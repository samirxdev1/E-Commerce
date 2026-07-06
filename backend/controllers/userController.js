const { db } = require("../config/db");

const updateProfile = async (req, res) => {
  try {
    const userId = req.user.uid;
    const { name, phone, address, gender, age } = req.body;

    if (!userId) {
      return res.status(400).json({ error: "User ID is required" });
    }

    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (phone !== undefined) updateData.phone = phone;
    if (address !== undefined) updateData.address = address;
    if (gender !== undefined) updateData.gender = gender;
    if (age !== undefined) updateData.age = age;

    await db.collection("users").doc(userId).set(updateData, { merge: true });

    res.status(200).json({
      message: "Profile updated successfully",
      profile: updateData
    });
  } catch (error) {
    console.error("Error updating profile:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

module.exports = {
  updateProfile
};
