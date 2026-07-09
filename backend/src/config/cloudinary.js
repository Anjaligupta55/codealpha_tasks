const cloudinary = require('cloudinary').v2;

/**
 * Configure Cloudinary media store variables
 */
const configureCloudinary = () => {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME || 'mock_cloud_name',
    api_key: process.env.CLOUDINARY_API_KEY || 'mock_api_key',
    api_secret: process.env.CLOUDINARY_API_SECRET || 'mock_api_secret',
  });
};

module.exports = {
  cloudinary,
  configureCloudinary,
};
