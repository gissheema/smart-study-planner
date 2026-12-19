
import StudySession from "../models/StudySession.js";
import mongoose from "mongoose";

// 1. CREATE STUDY SESSION
export const createSession = async (req, res) => {
  try {
    const {
      subject,
      topic,
      studyDate,
      duration,
      reminderTime
    } = req.body;

    if (
      !subject ||
      !topic ||
      !studyDate ||
      duration === undefined ||
      !reminderTime
    ) {
      return res.status(400).json({
        success: false,
        message: "All session fields are required"
      });
    }

    if (Number(duration) <= 0) {
      return res.status(400).json({
        success: false,
        message: "Duration must be greater than zero"
      });
    }

    // Create session for logged-in user
    const session = await StudySession.create({
      subject,
      topic,
      studyDate,
      duration,
      reminderTime,
      user: req.user.id
    });

    res.status(201).json({
      success: true,
      message: "Study session created successfully",
      data: session
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// 2. GET ALL STUDY SESSIONS
export const getSessions = async (req, res) => {
  try {

    // Only get logged-in user's sessions
    const sessions = await StudySession.find({
      user: req.user.id
    }).sort({ studyDate: 1 });

    res.status(200).json({
      success: true,
      count: sessions.length,
      data: sessions
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// 3. GET SINGLE STUDY SESSION
export const getSessionById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid session ID"
      });
    }

    const session = await StudySession.findOne({
      _id: id,
      user: req.user.id
    });

    if (!session) {
      return res.status(404).json({
        success: false,
        message: "Study session not found"
      });
    }

    res.status(200).json({
      success: true,
      data: session
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// 4. UPDATE STUDY SESSION
export const updateSession = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid session ID"
      });
    }

    // Only allow these fields to be updated
    const allowedFields = [
      "subject",
      "topic",
      "studyDate",
      "duration",
      "reminderTime",
      "status"
    ];

    const updateData = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided for update"
      });
    }

    const session = await StudySession.findOneAndUpdate(
      {
        _id: id,
        user: req.user.id
      },
      updateData,
      {
        new: true,
        runValidators: true
      }
    );

    if (!session) {
      return res.status(404).json({
        success: false,
        message: "Study session not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Study session updated successfully",
      data: session
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// 5. DELETE STUDY SESSION
export const deleteSession = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid session ID"
      });
    }

    const session = await StudySession.findOneAndDelete({
      _id: id,
      user: req.user.id
    });

    if (!session) {
      return res.status(404).json({
        success: false,
        message: "Study session not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Study session deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// 6. UPDATE SESSION STATUS
export const updateSessionStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid session ID"
      });
    }

    if (!["Pending", "Completed"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be Pending or Completed"
      });
    }

    const session = await StudySession.findOneAndUpdate(
      {
        _id: id,
        user: req.user.id
      },
      { status },
      {
        new: true,
        runValidators: true
      }
    );

    if (!session) {
      return res.status(404).json({
        success: false,
        message: "Study session not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Session status updated successfully",
      data: session
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
