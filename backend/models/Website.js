import mongoose from 'mongoose';

const websiteSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    businessName: {
      type: String,
      required: true,
    },
    businessType: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    content: {
      hero: {
        title: String,
        subtitle: String,
      },
      about: {
        text: String,
      },
      services: [
        {
          title: String,
          description: String,
        },
      ],
      contact: {
        email: String,
        phone: String,
        address: String,
      },
      stats: {
        clients: String,
        projects: String,
      },
    },
    theme: {
      primaryColor: String,
      secondaryColor: String,
      fontFamily: String,
    },
    isPublished: {
      type: Boolean,
      default: false,
    },
    price: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Website = mongoose.model('Website', websiteSchema);

export default Website;
