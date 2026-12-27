process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test_jwt_secret_for_automated_suite_2026';

const { describe, it, before, after } = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const request = require('supertest');
const { MongoMemoryServer } = require('mongodb-memory-server');

const app = require('../app');
const User = require('../models/User');
const Category = require('../models/Category');
const Subcategory = require('../models/Subcategory');
const Donation = require('../models/Donation');
const Notification = require('../models/Notification');
const {
  processPendingRequestReminders,
  processRecurringDonationReminders
} = require('../services/reminderService');

const DUMMY_PDF = Buffer.from('%PDF-1.4\n1 0 obj\n<<>>\nendobj\ntrailer\n<<>>\n%%EOF\n');

const extractCookies = (res) => {
  const raw = res.headers['set-cookie'] || [];
  const cookieHeader = raw.map((c) => c.split(';')[0]).join('; ');
  const xsrfMatch = cookieHeader.match(/XSRF-TOKEN=([^;]+)/);
  return {
    cookie: cookieHeader,
    csrf: xsrfMatch ? decodeURIComponent(xsrfMatch[1]) : ''
  };
};

describe('Daan Manch Backend Integration & Security Suite', () => {
  let mongoServer;
  let adminSession;
  let donorSession;
  let donor2Session;
  let ngoSession;
  let benSession;
  let approvedNgoId;
  let rejectedBenId;
  let ngoDocId;
  let activeCategoryId;
  let activeSubcategoryId;
  let inactiveCategoryId;
  let donorAddressId;
  let mainDonationId;
  let pendingDonationId;
  let complaintId;

  before(async () => {
    mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    await mongoose.connect(uri);

    // Seed an Admin directly (since public Admin registration is forbidden)
    await User.create({
      fullName: 'Test Admin',
      email: 'admin@test.local',
      phone: '9876543210',
      password: 'Password123',
      role: 'admin',
      accountStatus: 'active'
    });
  });

  after(async () => {
    await mongoose.disconnect();
    if (mongoServer) {
      await mongoServer.stop();
    }
  });

  it('HEALTH-01: GET /api/health returns healthy status', async () => {
    const res = await request(app).get('/api/health');
    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.data.city, 'Nagpur');
  });

  it('AUTH-01: Register donor with valid details', async () => {
    const res = await request(app).post('/api/auth/register/donor').send({
      fullName: 'Aarav Donor',
      email: 'donor@test.local',
      phone: '9876500001',
      password: 'Password123'
    });
    assert.equal(res.status, 201);
    assert.equal(res.body.success, true);
    assert.equal(res.body.data.user.role, 'donor');
    assert.equal(res.body.data.user.password, undefined);
    donorSession = extractCookies(res);
    assert.ok(donorSession.csrf);

    // Register a second donor for cross-user access checks
    const res2 = await request(app).post('/api/auth/register/donor').send({
      fullName: 'Second Donor',
      email: 'donor2@test.local',
      phone: '9876500002',
      password: 'Password123'
    });
    assert.equal(res2.status, 201);
    donor2Session = extractCookies(res2);
  });

  it('AUTH-04: Reject duplicate email registration', async () => {
    const res = await request(app).post('/api/auth/register/donor').send({
      fullName: 'Dup Donor',
      email: 'donor@test.local',
      phone: '9876500009',
      password: 'Password123'
    });
    assert.equal(res.status, 409);
    assert.equal(res.body.success, false);
  });

  it('AUTH-02: Register NGO with 5 required documents', async () => {
    const res = await request(app)
      .post('/api/auth/register/ngo')
      .field('fullName', 'Neha NGO Rep')
      .field('contactPerson', 'Neha NGO Rep')
      .field('email', 'ngo@test.local')
      .field('phone', '9876500003')
      .field('password', 'Password123')
      .field('organizationName', 'Nagpur Care Trust')
      .field('registrationType', 'Trust')
      .field('registrationNumber', 'MH-NGP-2026-01')
      .field('description', 'Supporting families in Nagpur')
      .field('fullAddress', '12 Civil Lines')
      .field('city', 'Nagpur')
      .field('state', 'Maharashtra')
      .field('postalCode', '440001')
      .attach('registration_certificate', DUMMY_PDF, 'reg.pdf')
      .attach('organization_pan', DUMMY_PDF, 'pan.pdf')
      .attach('address_proof', DUMMY_PDF, 'addr.pdf')
      .attach('representative_id', DUMMY_PDF, 'id.pdf')
      .attach('authorization_letter', DUMMY_PDF, 'auth.pdf');

    assert.equal(res.status, 201);
    assert.equal(res.body.data.user.role, 'ngo');
    assert.equal(res.body.data.user.ngoProfile.verificationStatus, 'pending');
    assert.equal(res.body.data.user.ngoProfile.documents.length, 5);
    approvedNgoId = res.body.data.user._id;
    ngoDocId = res.body.data.user.ngoProfile.documents[0]._id;
    ngoSession = extractCookies(res);
  });

  it('AUTH-03: Register Individual Beneficiary with 2 required documents', async () => {
    const res = await request(app)
      .post('/api/auth/register/beneficiary')
      .field('fullName', 'Ravi Beneficiary')
      .field('email', 'ben@test.local')
      .field('phone', '9876500004')
      .field('password', 'Password123')
      .field('purpose', 'Need clean winter clothes for my family members')
      .field('fullAddress', '45 Sitabuldi')
      .field('city', 'Nagpur')
      .field('state', 'Maharashtra')
      .field('postalCode', '440012')
      .field('identityDocumentType', 'Masked Aadhaar')
      .field('addressDocumentType', 'Recent Utility Bill')
      .attach('identity_proof', DUMMY_PDF, 'identity.pdf')
      .attach('address_proof', DUMMY_PDF, 'address.pdf');

    assert.equal(res.status, 201);
    assert.equal(res.body.data.user.role, 'beneficiary');
    assert.equal(res.body.data.user.beneficiaryProfile.verificationStatus, 'pending');
    rejectedBenId = res.body.data.user._id;
    benSession = extractCookies(res);
  });

  it('VER-08: Reject invalid file format on NGO registration', async () => {
    const res = await request(app)
      .post('/api/auth/register/ngo')
      .field('fullName', 'Bad File Rep')
      .field('contactPerson', 'Bad File Rep')
      .field('email', 'badngo@test.local')
      .field('phone', '9876500008')
      .field('password', 'Password123')
      .field('organizationName', 'Bad File NGO')
      .field('registrationType', 'Trust')
      .field('registrationNumber', 'BAD-001')
      .field('fullAddress', '10 Main Road')
      .field('city', 'Nagpur')
      .field('state', 'Maharashtra')
      .field('postalCode', '440001')
      .attach('registration_certificate', Buffer.from('fake'), 'malware.exe');

    assert.equal(res.status, 400);
    assert.equal(res.body.success, false);
  });

  it('AUTH-05/06/07: Login valid, login invalid, and unauthenticated protection', async () => {
    const bad = await request(app).post('/api/auth/login').send({
      email: 'admin@test.local',
      password: 'WrongPassword'
    });
    assert.equal(bad.status, 401);

    const good = await request(app).post('/api/auth/login').send({
      email: 'admin@test.local',
      password: 'Password123'
    });
    assert.equal(good.status, 200);
    adminSession = extractCookies(good);

    const unauth = await request(app).get('/api/auth/me');
    assert.equal(unauth.status, 401);
  });

  it('SEC-04: Reject state-changing request missing CSRF token', async () => {
    const res = await request(app)
      .post('/api/users/addresses')
      .set('Cookie', donorSession.cookie)
      .send({
        label: 'Home',
        fullAddress: '101 Dharampeth',
        city: 'Nagpur',
        state: 'Maharashtra',
        postalCode: '440010'
      });
    assert.equal(res.status, 403);
    assert.match(res.body.message, /CSRF/i);
  });

  it('VER-05/06/07: Private doc protection & non-admin cannot approve', async () => {
    // Donor cannot approve NGO
    const nonAdminApprove = await request(app)
      .patch(`/api/verifications/ngos/${approvedNgoId}/approve`)
      .set('Cookie', donorSession.cookie)
      .set('X-CSRF-Token', donorSession.csrf);
    assert.equal(nonAdminApprove.status, 403);

    // Donor cannot access NGO private verification document
    const donorDoc = await request(app)
      .get(`/api/verifications/documents/${approvedNgoId}/${ngoDocId}`)
      .set('Cookie', donorSession.cookie);
    assert.equal(donorDoc.status, 403);

    // Owner NGO can view own private doc
    const ownerDoc = await request(app)
      .get(`/api/verifications/documents/${approvedNgoId}/${ngoDocId}`)
      .set('Cookie', ngoSession.cookie);
    assert.equal(ownerDoc.status, 200);

    // Admin can view NGO private doc
    const adminDoc = await request(app)
      .get(`/api/verifications/documents/${approvedNgoId}/${ngoDocId}`)
      .set('Cookie', adminSession.cookie);
    assert.equal(adminDoc.status, 200);

    // Unapproved NGO cannot fetch recipient requests
    const unapprovedList = await request(app)
      .get('/api/donations/recipient-requests')
      .set('Cookie', ngoSession.cookie);
    assert.equal(unapprovedList.status, 403);
  });

  it('VER-03/04: Admin approves NGO and rejects Beneficiary', async () => {
    const approve = await request(app)
      .patch(`/api/verifications/ngos/${approvedNgoId}/approve`)
      .set('Cookie', adminSession.cookie)
      .set('X-CSRF-Token', adminSession.csrf);
    assert.equal(approve.status, 200);
    assert.equal(approve.body.data.user.ngoProfile.verificationStatus, 'approved');

    const reject = await request(app)
      .patch(`/api/verifications/beneficiaries/${rejectedBenId}/reject`)
      .set('Cookie', adminSession.cookie)
      .set('X-CSRF-Token', adminSession.csrf)
      .send({ reason: 'Blurry address proof document' });
    assert.equal(reject.status, 200);
    assert.equal(reject.body.data.user.beneficiaryProfile.verificationStatus, 'rejected');
  });

  it('CAT-01: Admin creates active & inactive categories/subcategories', async () => {
    const catRes = await request(app)
      .post('/api/categories')
      .set('Cookie', adminSession.cookie)
      .set('X-CSRF-Token', adminSession.csrf)
      .send({ name: 'Clothes', description: 'Wearable clothes' });
    assert.equal(catRes.status, 201);
    activeCategoryId = catRes.body.data.category._id;

    const subRes = await request(app)
      .post('/api/categories/subcategories')
      .set('Cookie', adminSession.cookie)
      .set('X-CSRF-Token', adminSession.csrf)
      .send({ categoryId: activeCategoryId, name: 'Winter Wear' });
    assert.equal(subRes.status, 201);
    activeSubcategoryId = subRes.body.data.subcategory._id;

    const inact = await request(app)
      .post('/api/categories')
      .set('Cookie', adminSession.cookie)
      .set('X-CSRF-Token', adminSession.csrf)
      .send({ name: 'Old Category' });
    inactiveCategoryId = inact.body.data.category._id;
    await request(app)
      .patch(`/api/categories/${inactiveCategoryId}/status`)
      .set('Cookie', adminSession.cookie)
      .set('X-CSRF-Token', adminSession.csrf)
      .send({ isActive: false });

    // Non-admin cannot create category
    const denied = await request(app)
      .post('/api/categories')
      .set('Cookie', donorSession.cookie)
      .set('X-CSRF-Token', donorSession.csrf)
      .send({ name: 'Hack Category' });
    assert.equal(denied.status, 403);
  });

  it('ADDR-01: Donor adds Nagpur address; rejects non-Nagpur city', async () => {
    const badCity = await request(app)
      .post('/api/users/addresses')
      .set('Cookie', donorSession.cookie)
      .set('X-CSRF-Token', donorSession.csrf)
      .send({
        label: 'Home',
        fullAddress: '10 MG Road',
        city: 'Mumbai',
        state: 'Maharashtra',
        postalCode: '400001'
      });
    assert.equal(badCity.status, 400);

    const goodAddr = await request(app)
      .post('/api/users/addresses')
      .set('Cookie', donorSession.cookie)
      .set('X-CSRF-Token', donorSession.csrf)
      .send({
        label: 'Home',
        fullAddress: '101 Dharampeth',
        landmark: 'Near Traffic Park',
        city: 'Nagpur',
        state: 'Maharashtra',
        postalCode: '440010'
      });
    assert.equal(goodAddr.status, 201);
    donorAddressId = goodAddr.body.data.addresses[0]._id;
    assert.ok(donorAddressId);
  });

  it('DON-01/02/03: Create valid donation & reject invalid recipient rules', async () => {
    const baseItems = JSON.stringify([
      {
        category: activeCategoryId,
        subcategory: activeSubcategoryId,
        itemName: 'Warm Jackets',
        quantity: 3,
        unit: 'pieces',
        condition: 'Good'
      }
    ]);
    const baseAddr = JSON.stringify({
      fullAddress: '101 Dharampeth',
      city: 'Nagpur',
      state: 'Maharashtra',
      postalCode: '440010'
    });
    const basePickup = JSON.stringify({
      date: new Date(Date.now() + 86400000 * 2).toISOString().slice(0, 10),
      timeSlot: '09:00 AM - 12:00 PM'
    });

    // Reject rejected beneficiary
    const unapproved = await request(app)
      .post('/api/donations')
      .set('Cookie', donorSession.cookie)
      .set('X-CSRF-Token', donorSession.csrf)
      .send({
        recipientId: rejectedBenId,
        items: baseItems,
        pickupAddress: baseAddr,
        preferredPickup: basePickup
      });
    assert.equal(unapproved.status, 400);

    // Reject multiple recipients
    const multi = await request(app)
      .post('/api/donations')
      .set('Cookie', donorSession.cookie)
      .set('X-CSRF-Token', donorSession.csrf)
      .send({
        recipientId: [approvedNgoId, rejectedBenId],
        items: baseItems,
        pickupAddress: baseAddr,
        preferredPickup: basePickup
      });
    assert.equal(multi.status, 400);

    // Create valid donation
    const created = await request(app)
      .post('/api/donations')
      .set('Cookie', donorSession.cookie)
      .set('X-CSRF-Token', donorSession.csrf)
      .send({
        recipientId: approvedNgoId,
        items: baseItems,
        pickupAddress: baseAddr,
        preferredPickup: basePickup
      });
    assert.equal(created.status, 201);
    assert.equal(created.body.data.donation.requestStatus, 'pending');
    assert.equal(created.body.data.donation.currentProgress, 'donation_created');
    mainDonationId = created.body.data.donation._id;

    // Create a second pending donation for 24h reminder test
    const pending2 = await request(app)
      .post('/api/donations')
      .set('Cookie', donorSession.cookie)
      .set('X-CSRF-Token', donorSession.csrf)
      .send({
        recipientId: approvedNgoId,
        items: baseItems,
        pickupAddress: baseAddr,
        preferredPickup: basePickup
      });
    assert.equal(pending2.status, 201);
    pendingDonationId = pending2.body.data.donation._id;
  });

  it('DON-04/05/07/08: No donor edit/cancel, no reject, cross-user access denied', async () => {
    const cancelAttempt = await request(app)
      .delete(`/api/donations/${mainDonationId}`)
      .set('Cookie', donorSession.cookie)
      .set('X-CSRF-Token', donorSession.csrf);
    assert.equal(cancelAttempt.status, 404);

    const rejectAttempt = await request(app)
      .patch(`/api/donations/${mainDonationId}/reject`)
      .set('Cookie', ngoSession.cookie)
      .set('X-CSRF-Token', ngoSession.csrf);
    assert.equal(rejectAttempt.status, 404);

    const otherDonorView = await request(app)
      .get(`/api/donations/${mainDonationId}`)
      .set('Cookie', donor2Session.cookie);
    assert.equal(otherDonorView.status, 403);
  });

  it('DON-06/09/10/12 & PICK-02/03: Full workflow Accept -> Schedule -> Collected -> Distributed', async () => {
    // Cannot mark distributed before accepted/collected
    const earlyDist = await request(app)
      .patch(`/api/donations/${mainDonationId}/distributed`)
      .set('Cookie', ngoSession.cookie)
      .set('X-CSRF-Token', ngoSession.csrf);
    assert.equal(earlyDist.status, 400);

    // Accept request
    const acc = await request(app)
      .patch(`/api/donations/${mainDonationId}/accept`)
      .set('Cookie', ngoSession.cookie)
      .set('X-CSRF-Token', ngoSession.csrf);
    assert.equal(acc.status, 200);
    assert.equal(acc.body.data.donation.requestStatus, 'accepted');
    assert.equal(acc.body.data.donation.currentProgress, 'request_accepted');

    // Duplicate accept rejected
    const dupAcc = await request(app)
      .patch(`/api/donations/${mainDonationId}/accept`)
      .set('Cookie', ngoSession.cookie)
      .set('X-CSRF-Token', ngoSession.csrf);
    assert.equal(dupAcc.status, 409);

    // Confirm pickup schedule (NGO)
    const sched = await request(app)
      .patch(`/api/donations/${mainDonationId}/pickup-schedule`)
      .set('Cookie', ngoSession.cookie)
      .set('X-CSRF-Token', ngoSession.csrf)
      .send({
        date: new Date(Date.now() + 86400000 * 3).toISOString().slice(0, 10),
        timeSlot: '12:00 PM - 03:00 PM',
        reason: 'Confirmed by NGO'
      });
    assert.equal(sched.status, 200);
    assert.equal(sched.body.data.donation.currentProgress, 'pickup_scheduled');

    // Reschedule pickup (Donor)
    const resched = await request(app)
      .patch(`/api/donations/${mainDonationId}/pickup-schedule`)
      .set('Cookie', donorSession.cookie)
      .set('X-CSRF-Token', donorSession.csrf)
      .send({
        date: new Date(Date.now() + 86400000 * 4).toISOString().slice(0, 10),
        timeSlot: '03:00 PM - 06:00 PM',
        reason: 'Donor available in afternoon'
      });
    assert.equal(resched.status, 200);
    assert.equal(resched.body.data.donation.rescheduleHistory.length, 2);

    // Cannot mark distributed before collected
    const skipCol = await request(app)
      .patch(`/api/donations/${mainDonationId}/distributed`)
      .set('Cookie', ngoSession.cookie)
      .set('X-CSRF-Token', ngoSession.csrf);
    assert.equal(skipCol.status, 400);

    // Mark collected
    const col = await request(app)
      .patch(`/api/donations/${mainDonationId}/collected`)
      .set('Cookie', ngoSession.cookie)
      .set('X-CSRF-Token', ngoSession.csrf);
    assert.equal(col.status, 200);
    assert.equal(col.body.data.donation.currentProgress, 'collected');

    // Mark distributed
    const dist = await request(app)
      .patch(`/api/donations/${mainDonationId}/distributed`)
      .set('Cookie', ngoSession.cookie)
      .set('X-CSRF-Token', ngoSession.csrf);
    assert.equal(dist.status, 200);
    assert.equal(dist.body.data.donation.currentProgress, 'distributed');
  });

  it('FB-01/02/03: Feedback eligibility and duplicate prevention', async () => {
    // Reject feedback for pending donation
    const fbPending = await request(app)
      .post('/api/feedback')
      .set('Cookie', donorSession.cookie)
      .set('X-CSRF-Token', donorSession.csrf)
      .send({ donationId: pendingDonationId, rating: 5 });
    assert.equal(fbPending.status, 400);

    // Submit valid feedback for distributed donation
    const fbOk = await request(app)
      .post('/api/feedback')
      .set('Cookie', donorSession.cookie)
      .set('X-CSRF-Token', donorSession.csrf)
      .send({ donationId: mainDonationId, rating: 5, comment: 'Smooth pickup!' });
    assert.equal(fbOk.status, 201);

    // Duplicate feedback rejected
    const fbDup = await request(app)
      .post('/api/feedback')
      .set('Cookie', donorSession.cookie)
      .set('X-CSRF-Token', donorSession.csrf)
      .send({ donationId: mainDonationId, rating: 4 });
    assert.equal(fbDup.status, 409);
  });

  it('PICK-04/05/06 & RECURRING: Reminder scheduler fires once and never auto-creates donations', async () => {
    // Age pendingDonationId by 25 hours
    const olderDate = new Date(Date.now() - 25 * 60 * 60 * 1000);
    await Donation.collection.updateOne(
      { _id: new mongoose.Types.ObjectId(pendingDonationId) },
      { $set: { createdAt: olderDate } }
    );

    const firstRun = await processPendingRequestReminders();
    assert.equal(firstRun, 1);

    const secondRun = await processPendingRequestReminders();
    assert.equal(secondRun, 0);

    // Enable recurring reminder for donor with past nextReminderAt
    const donor = await User.findOne({ email: 'donor@test.local' });
    const countBefore = await Donation.countDocuments({ donor: donor._id });

    await request(app)
      .put('/api/users/reminders')
      .set('Cookie', donorSession.cookie)
      .set('X-CSRF-Token', donorSession.csrf)
      .send({ enabled: true, intervalMonths: 3 });

    await User.updateOne(
      { _id: donor._id },
      { $set: { 'donorProfile.reminders.nextReminderAt': new Date(Date.now() - 1000) } }
    );

    const recSent = await processRecurringDonationReminders();
    assert.equal(recSent, 1);

    const countAfter = await Donation.countDocuments({ donor: donor._id });
    assert.equal(countAfter, countBefore); // Never auto-creates donations!
  });

  it('CMP-01/04/05/06: Complaints lifecycle & access control', async () => {
    const createCmp = await request(app)
      .post('/api/complaints')
      .set('Cookie', donorSession.cookie)
      .set('X-CSRF-Token', donorSession.csrf)
      .field('subject', 'Pickup delay issue')
      .field('description', 'The pickup was delayed by two hours without prior notice.');
    assert.equal(createCmp.status, 201);
    complaintId = createCmp.body.data.complaint._id;

    // Other donor cannot access complaint
    const forbidden = await request(app)
      .get(`/api/complaints/${complaintId}`)
      .set('Cookie', donor2Session.cookie);
    assert.equal(forbidden.status, 403);

    // Admin updates to in_progress and resolved
    const inProg = await request(app)
      .patch(`/api/complaints/${complaintId}/status`)
      .set('Cookie', adminSession.cookie)
      .set('X-CSRF-Token', adminSession.csrf)
      .send({ status: 'in_progress', adminNotes: 'Investigating with NGO' });
    assert.equal(inProg.status, 200);

    const resolved = await request(app)
      .patch(`/api/complaints/${complaintId}/status`)
      .set('Cookie', adminSession.cookie)
      .set('X-CSRF-Token', adminSession.csrf)
      .send({ status: 'resolved', adminNotes: 'Issue clarified and resolved' });
    assert.equal(resolved.status, 200);
    assert.equal(resolved.body.data.complaint.status, 'resolved');
  });

  it('ADM-01/02 & AUTH-09: Admin access control, reports, suspension, logout', async () => {
    const nonAdmin = await request(app)
      .get('/api/admin/dashboard')
      .set('Cookie', donorSession.cookie);
    assert.equal(nonAdmin.status, 403);

    const dash = await request(app)
      .get('/api/admin/dashboard')
      .set('Cookie', adminSession.cookie);
    assert.equal(dash.status, 200);
    assert.equal(dash.body.data.stats.totalDonations, 2);

    const reports = await request(app)
      .get('/api/admin/reports')
      .set('Cookie', adminSession.cookie);
    assert.equal(reports.status, 200);
    assert.equal(reports.body.data.reports.feedback.totalFeedbacks, 1);

    // Logout donor
    const logout = await request(app)
      .post('/api/auth/logout')
      .set('Cookie', donorSession.cookie)
      .set('X-CSRF-Token', donorSession.csrf);
    assert.equal(logout.status, 200);

    // Suspend donor2 and verify blocked login
    const donor2 = await User.findOne({ email: 'donor2@test.local' });
    await request(app)
      .patch(`/api/admin/users/${donor2._id}/status`)
      .set('Cookie', adminSession.cookie)
      .set('X-CSRF-Token', adminSession.csrf)
      .send({ accountStatus: 'suspended' });

    const suspendedLogin = await request(app).post('/api/auth/login').send({
      email: 'donor2@test.local',
      password: 'Password123'
    });
    assert.equal(suspendedLogin.status, 403);
  });

  it('VER-RESUB-01/02: Document resubmission, access control, and magic-bytes validation', async () => {
    // Reject forged PDF (wrong magic bytes)
    const forged = await request(app)
      .post('/api/verifications/documents')
      .set('Cookie', benSession.cookie)
      .set('X-CSRF-Token', benSession.csrf)
      .attach('address_proof', Buffer.from('NOT_A_REAL_PDF'), 'fake.pdf');
    assert.equal(forged.status, 400);
    assert.match(forged.body.message, /content does not match/i);

    // Approved NGO cannot resubmit
    const approvedAttempt = await request(app)
      .post('/api/verifications/documents')
      .set('Cookie', ngoSession.cookie)
      .set('X-CSRF-Token', ngoSession.csrf)
      .attach('address_proof', DUMMY_PDF, 'new_addr.pdf');
    assert.equal(approvedAttempt.status, 400);

    // Rejected beneficiary resubmits valid PDF -> resets to pending
    const resub = await request(app)
      .post('/api/verifications/documents')
      .set('Cookie', benSession.cookie)
      .set('X-CSRF-Token', benSession.csrf)
      .field('addressDocumentType', 'Voter ID')
      .attach('address_proof', DUMMY_PDF, 'updated_addr.pdf');
    assert.equal(resub.status, 200);
    assert.equal(resub.body.data.verificationStatus, 'pending');
  });

  it('CAT-EDIT-01 & ADM-USER-01: Admin category/subcategory edit & user details retrieval', async () => {
    // Edit category
    const editCat = await request(app)
      .put(`/api/categories/${activeCategoryId}`)
      .set('Cookie', adminSession.cookie)
      .set('X-CSRF-Token', adminSession.csrf)
      .send({ name: 'Clothing & Apparel', description: 'Updated desc' });
    assert.equal(editCat.status, 200);
    assert.equal(editCat.body.data.category.name, 'Clothing & Apparel');

    // Edit subcategory
    const editSub = await request(app)
      .put(`/api/categories/subcategories/${activeSubcategoryId}`)
      .set('Cookie', adminSession.cookie)
      .set('X-CSRF-Token', adminSession.csrf)
      .send({ name: 'Winter Jackets & Wear' });
    assert.equal(editSub.status, 200);
    assert.equal(editSub.body.data.subcategory.name, 'Winter Jackets & Wear');

    // Admin fetches donor user details + donation history
    const donor = await User.findOne({ email: 'donor@test.local' });
    const details = await request(app)
      .get(`/api/admin/users/${donor._id}`)
      .set('Cookie', adminSession.cookie);
    assert.equal(details.status, 200);
    assert.equal(details.body.data.user.email, 'donor@test.local');
    assert.equal(details.body.data.donationHistory.length, 2);

    // Non-admin denied user details
    const denied = await request(app)
      .get(`/api/admin/users/${donor._id}`)
      .set('Cookie', ngoSession.cookie);
    assert.equal(denied.status, 403);
  });

  it('AUTH-LOGIN-ALL & GMAIL-DOT: Manual login works for Donor, NGO, Beneficiary, Admin & dotted Gmail', async () => {
    // Register with dotted gmail address (like a real user typing manually)
    const reg = await request(app).post('/api/auth/register/donor').send({
      fullName: 'Sejal Sharma',
      email: 'Sejal.Sharma@gmail.com',
      phone: '9876500011',
      password: 'Password123'
    });
    assert.equal(reg.status, 201);
    assert.equal(reg.body.data.user.email, 'sejal.sharma@gmail.com');

    // Manual login with dotted email in mixed case
    const loginDot = await request(app).post('/api/auth/login').send({
      email: 'sejal.sharma@Gmail.com',
      password: 'Password123'
    });
    assert.equal(loginDot.status, 200);

    // NGO & Beneficiary manual login
    const ngoLogin = await request(app).post('/api/auth/login').send({
      email: 'ngo@test.local',
      password: 'Password123'
    });
    assert.equal(ngoLogin.status, 200);

    const benLogin = await request(app).post('/api/auth/login').send({
      email: 'ben@test.local',
      password: 'Password123'
    });
    assert.equal(benLogin.status, 200);
  });

  it('VAL-NAME-PHONE-DUP: Reject numeric-only names, invalid phones, duplicate phones across roles, and empty NGO fields', async () => {
    // Donor numeric-only full name
    const numDonor = await request(app).post('/api/auth/register/donor').send({
      fullName: '123456',
      email: 'numdonor@test.local',
      phone: '9876500021',
      password: 'Password123'
    });
    assert.equal(numDonor.status, 400);
    assert.match(numDonor.body.message, /cannot be numeric only/i);

    // Beneficiary numeric-only full name
    const numBen = await request(app)
      .post('/api/auth/register/beneficiary')
      .field('fullName', '987654')
      .field('email', 'numben@test.local')
      .field('phone', '9876500022')
      .field('password', 'Password123')
      .field('purpose', 'Need clean winter clothes for my family')
      .field('fullAddress', '10 Sitabuldi')
      .field('city', 'Nagpur')
      .field('state', 'Maharashtra')
      .field('postalCode', '440012')
      .attach('identity_proof', DUMMY_PDF, 'id.pdf')
      .attach('address_proof', DUMMY_PDF, 'addr.pdf');
    assert.equal(numBen.status, 400);
    assert.match(numBen.body.message, /cannot be numeric only/i);

    // Donor invalid 5-digit & alphabetic mobile numbers
    const shortPhone = await request(app).post('/api/auth/register/donor').send({
      fullName: 'Valid Name',
      email: 'shortp@test.local',
      phone: '98765',
      password: 'Password123'
    });
    assert.equal(shortPhone.status, 400);

    const alphaPhone = await request(app).post('/api/auth/register/donor').send({
      fullName: 'Valid Name',
      email: 'alphap@test.local',
      phone: '98765abcde',
      password: 'Password123'
    });
    assert.equal(alphaPhone.status, 400);

    // Duplicate mobile number across roles (donor phone used by NGO, then Beneficiary)
    const dupPhoneNgo = await request(app)
      .post('/api/auth/register/ngo')
      .field('fullName', 'Dup Phone NGO')
      .field('contactPerson', 'Dup Phone NGO')
      .field('email', 'dupphone_ngo@test.local')
      .field('phone', '9876500001') // donor@test.local's phone
      .field('password', 'Password123')
      .field('organizationName', 'Dup Phone Trust')
      .field('registrationType', 'Trust')
      .field('registrationNumber', 'DUP-01')
      .field('fullAddress', '10 Civil Lines')
      .field('city', 'Nagpur')
      .field('state', 'Maharashtra')
      .field('postalCode', '440001')
      .attach('registration_certificate', DUMMY_PDF, 'reg.pdf')
      .attach('organization_pan', DUMMY_PDF, 'pan.pdf')
      .attach('address_proof', DUMMY_PDF, 'addr.pdf')
      .attach('representative_id', DUMMY_PDF, 'id.pdf')
      .attach('authorization_letter', DUMMY_PDF, 'auth.pdf');
    assert.equal(dupPhoneNgo.status, 409);
    assert.match(dupPhoneNgo.body.message, /mobile number is already registered/i);

    const dupPhoneBen = await request(app)
      .post('/api/auth/register/beneficiary')
      .field('fullName', 'Dup Phone Ben')
      .field('email', 'dupphone_ben@test.local')
      .field('phone', '9876500003') // ngo@test.local's phone
      .field('password', 'Password123')
      .field('purpose', 'Need clean household items for family')
      .field('fullAddress', '10 Sitabuldi')
      .field('city', 'Nagpur')
      .field('state', 'Maharashtra')
      .field('postalCode', '440012')
      .attach('identity_proof', DUMMY_PDF, 'id.pdf')
      .attach('address_proof', DUMMY_PDF, 'addr.pdf');
    assert.equal(dupPhoneBen.status, 409);
    assert.match(dupPhoneBen.body.message, /mobile number is already registered/i);

    // Empty NGO submission rejected
    const emptyNgo = await request(app).post('/api/auth/register/ngo').send({});
    assert.equal(emptyNgo.status, 400);
  });

  it('RESCHED-HIST-01: Donation details returns chronological rescheduleHistory', async () => {
    const res = await request(app)
      .get(`/api/donations/${mainDonationId}`)
      .set('Cookie', ngoSession.cookie);
    assert.equal(res.status, 200);
    assert.equal(res.body.data.donation.rescheduleHistory.length, 2);
  });
});
