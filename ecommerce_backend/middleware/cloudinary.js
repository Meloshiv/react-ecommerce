const v2 = require("cloudinary").v2;
const fs = require("fs").promises;




const uploadContentCloudinary = async (files) => {
  console.log(files)
  const responses = [];
  v2.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key:process.env.API_KEY,
    
    api_secret: process.env.API_SECRET,
  });
  try {
    for (const file of files) {
      const response = await v2.uploader.upload(file.path, {
        resource_type: "auto",
        folder: "mystore",
      });
      responses.push({ fieldname: file.fieldname, ...response });
      await fs.unlink(file.path); // Delete the file after successful upload
    }

    return responses;
  } catch (error) {
    console.error("Upload error:", error);

    // Ensure all files are deleted even if upload fails

    for (const file of files) {
      try {
        await fs.unlink(file.path);
      } catch (unlinkError) {
        console.error("File unlink error:", unlinkError);
      }
    }

    return null;
  }
};

const deleteContent = async (publicIds) => {
  v2.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key:process.env.API_KEY,
    api_secret: process.env.API_SECRET,
  });
  try {
    
    if (Array.isArray(publicIds)) {
      const deletePromises = publicIds.map((id) =>
        v2.uploader.destroy(id)
      );
      await Promise.all(deletePromises);
    } else {
      await v2.uploader.destroy(publicIds);
    }
  } catch (error) {
    console.error("Delete error:", error);
    throw error;
  }
};

module.exports = { uploadContentCloudinary, deleteContent };
