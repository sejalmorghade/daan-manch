const mongoose = require('mongoose');

const donationItemSchema = new mongoose.Schema(
  {
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'Category is required']
    },
    categoryName: {
      type: String,
      required: true,
      trim: true
    },
    subcategory: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Subcategory',
      required: [true, 'Subcategory is required']
    },
    subcategoryName: {
      type: String,
      required: true,
      trim: true
    },
    itemName: {
      type: String,
      required: [true, 'Item name is required'],
      trim: true,
      maxlength: 150
    },
    quantity: {
      type: Number,
      required: [true, 'Quantity is required'],
      min: [1, 'Quantity must be at least 1'],
      max: [10000, 'Quantity is unreasonably large']
    },
    unit: {
      type: String,
      required: [true, 'Unit is required'],
      trim: true,
      enum: ['pieces', 'pairs', 'sets', 'boxes', 'bags', 'kg']
    },
    condition: {
      type: String,
      required: [true, 'Item condition is required'],
      enum: ['Like New', 'Good', 'Usable']
    },
    description: {
      type: String,
      trim: true,
      maxlength: 500,
      default: ''
    },
    photo: {
      fileName: { type: String },
      filePath: { type: String },
      mimeType: { type: String },
      uploadedAt: { type: Date }
    }
  },
  { _id: true }
);

const pickupAddressSnapshotSchema = new mongoose.Schema(
  {
    fullAddress: { type: String, required: true, trim: true },
    landmark: { type: String, trim: true, default: '' },
    city: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
    postalCode: { type: String, required: true, trim: true }
  },
  { _id: false }
);

const statusHistorySchema = new mongoose.Schema(
  {
    status: {
      type: String,
      enum: [
        'donation_created',
        'request_accepted',
        'pickup_scheduled',
        'collected',
        'distributed'
      ],
      required: true
    },
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    updatedAt: {
      type: Date,
      default: Date.now
    },
    note: {
      type: String,
      trim: true,
      maxlength: 300,
      default: ''
    }
  },
  { _id: true }
);

const rescheduleHistorySchema = new mongoose.Schema(
  {
    previousSchedule: {
      date: { type: Date },
      timeSlot: { type: String }
    },
    updatedSchedule: {
      date: { type: Date, required: true },
      timeSlot: { type: String, required: true }
    },
    changedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    changedByRole: {
      type: String,
      enum: ['donor', 'ngo', 'beneficiary'],
      required: true
    },
    reason: {
      type: String,
      trim: true,
      maxlength: 300,
      default: ''
    },
    changedAt: {
      type: Date,
      default: Date.now
    }
  },
  { _id: true }
);

const donationSchema = new mongoose.Schema(
  {
    donationRef: {
      type: String,
      unique: true,
      required: true
    },
    donor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Donor is required']
    },
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Recipient is required']
    },
    recipientRole: {
      type: String,
      enum: ['ngo', 'beneficiary'],
      required: [true, 'Recipient role is required']
    },
    items: {
      type: [donationItemSchema],
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0,
        message: 'At least one donation item is required'
      }
    },
    pickupAddress: {
      type: pickupAddressSnapshotSchema,
      required: [true, 'Pickup address is required']
    },
    preferredPickup: {
      date: {
        type: Date,
        required: [true, 'Preferred pickup date is required']
      },
      timeSlot: {
        type: String,
        required: [true, 'Preferred pickup time slot is required'],
        trim: true
      }
    },
    confirmedPickup: {
      date: { type: Date, default: null },
      timeSlot: { type: String, default: null },
      confirmedAt: { type: Date, default: null },
      confirmedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null
      }
    },
    rescheduleHistory: {
      type: [rescheduleHistorySchema],
      default: []
    },
    requestStatus: {
      type: String,
      enum: ['pending', 'accepted'],
      default: 'pending'
    },
    currentProgress: {
      type: String,
      enum: [
        'donation_created',
        'request_accepted',
        'pickup_scheduled',
        'collected',
        'distributed'
      ],
      default: 'donation_created'
    },
    reminderSentAt: {
      type: Date,
      default: null
    },
    statusHistory: {
      type: [statusHistorySchema],
      default: []
    }
  },
  { timestamps: true }
);

// Indexes per DATABASE_ARCHITECTURE.md
donationSchema.index({ donor: 1, createdAt: -1 });
donationSchema.index({ recipient: 1, requestStatus: 1 });
donationSchema.index({ currentProgress: 1 });
donationSchema.index({ createdAt: -1 });
donationSchema.index({ requestStatus: 1, reminderSentAt: 1, createdAt: 1 });

module.exports = mongoose.model('Donation', donationSchema);
