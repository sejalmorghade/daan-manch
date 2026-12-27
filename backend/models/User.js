const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const addressSchema = new mongoose.Schema(
  {
    label: {
      type: String,
      enum: ['Home', 'Office', 'Other'],
      default: 'Home',
      trim: true
    },
    fullAddress: {
      type: String,
      required: [true, 'Full address is required'],
      trim: true,
      maxlength: 300
    },
    landmark: {
      type: String,
      trim: true,
      maxlength: 150,
      default: ''
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true,
      default: 'Nagpur'
    },
    state: {
      type: String,
      required: [true, 'State is required'],
      trim: true,
      default: 'Maharashtra'
    },
    postalCode: {
      type: String,
      required: [true, 'Postal code is required'],
      trim: true,
      match: [/^\d{6}$/, 'Postal code must be a valid 6-digit PIN code']
    },
    isDefault: {
      type: Boolean,
      default: false
    }
  },
  { _id: true }
);

const verificationDocumentSchema = new mongoose.Schema(
  {
    documentType: {
      type: String,
      required: true,
      trim: true
    },
    documentSubtype: {
      type: String,
      trim: true,
      default: ''
    },
    fileName: {
      type: String,
      required: true
    },
    filePath: {
      type: String,
      required: true
    },
    mimeType: {
      type: String,
      required: true
    },
    size: {
      type: Number,
      required: true
    },
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  },
  { _id: true }
);

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: [2, 'Full name must be at least 2 characters'],
      maxlength: [100, 'Full name cannot exceed 100 characters']
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please provide a valid email address']
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [8, 'Password must be at least 8 characters'],
      select: false
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      match: [/^[6-9]\d{9}$/, 'Please provide a valid 10-digit Indian mobile number']
    },
    role: {
      type: String,
      enum: ['donor', 'ngo', 'beneficiary', 'admin'],
      required: [true, 'User role is required']
    },
    accountStatus: {
      type: String,
      enum: ['active', 'suspended'],
      default: 'active'
    },
    profileImage: {
      type: String,
      default: ''
    },
    donorProfile: {
      addresses: {
        type: [addressSchema],
        default: []
      },
      reminders: {
        enabled: {
          type: Boolean,
          default: false
        },
        intervalMonths: {
          type: Number,
          default: 3,
          min: 1,
          max: 12
        },
        nextReminderAt: {
          type: Date,
          default: null
        },
        lastRemindedAt: {
          type: Date,
          default: null
        }
      }
    },
    ngoProfile: {
      organizationName: {
        type: String,
        trim: true,
        maxlength: 150
      },
      registrationType: {
        type: String,
        enum: ['Trust', 'Society', 'Section 8']
      },
      registrationNumber: {
        type: String,
        trim: true,
        maxlength: 100
      },
      description: {
        type: String,
        trim: true,
        maxlength: 1000,
        default: ''
      },
      address: {
        fullAddress: { type: String, trim: true, maxlength: 300 },
        landmark: { type: String, trim: true, maxlength: 150, default: '' },
        city: { type: String, trim: true, default: 'Nagpur' },
        state: { type: String, trim: true, default: 'Maharashtra' },
        postalCode: { type: String, trim: true }
      },
      contactPerson: {
        type: String,
        trim: true,
        maxlength: 100
      },
      documents: {
        type: [verificationDocumentSchema],
        default: []
      },
      verificationStatus: {
        type: String,
        enum: ['pending', 'approved', 'rejected', 'suspended'],
        default: 'pending'
      },
      rejectionReason: {
        type: String,
        trim: true,
        default: ''
      },
      reviewedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null
      },
      reviewedAt: {
        type: Date,
        default: null
      }
    },
    beneficiaryProfile: {
      address: {
        fullAddress: { type: String, trim: true, maxlength: 300 },
        landmark: { type: String, trim: true, maxlength: 150, default: '' },
        city: { type: String, trim: true, default: 'Nagpur' },
        state: { type: String, trim: true, default: 'Maharashtra' },
        postalCode: { type: String, trim: true }
      },
      purpose: {
        type: String,
        trim: true,
        maxlength: 500
      },
      documents: {
        type: [verificationDocumentSchema],
        default: []
      },
      verificationStatus: {
        type: String,
        enum: ['pending', 'approved', 'rejected', 'suspended'],
        default: 'pending'
      },
      rejectionReason: {
        type: String,
        trim: true,
        default: ''
      },
      reviewedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null
      },
      reviewedAt: {
        type: Date,
        default: null
      }
    }
  },
  { timestamps: true }
);

// Indexes
userSchema.index({ role: 1 });
userSchema.index({ accountStatus: 1 });
userSchema.index({ 'ngoProfile.verificationStatus': 1 });
userSchema.index({ 'beneficiaryProfile.verificationStatus': 1 });

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password
userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Helper to check if recipient is eligible to receive donations
userSchema.methods.isEligibleRecipient = function () {
  if (this.accountStatus !== 'active') return false;
  if (this.role === 'ngo') {
    return this.ngoProfile?.verificationStatus === 'approved';
  }
  if (this.role === 'beneficiary') {
    return this.beneficiaryProfile?.verificationStatus === 'approved';
  }
  return false;
};

module.exports = mongoose.model('User', userSchema);
