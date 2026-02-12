import Conversation from "../Models/conversation.js";

export const newConversation = async (req, res) => {
  try {
    const senderId = req.body.senderId;
    const receiverId = req.body.receiverId;
    console.log("hell owner", senderId, receiverId);

    // Check if conversation already exists
    const exist = await Conversation.findOne({
      members: { $all: [senderId, receiverId] },
    });

    if (exist) {
      return res.status(200).json("Conversation already exists");
    }

    // Create new conversation
    const newConversation = new Conversation({
      members: [senderId, receiverId],
    });

    await newConversation.save();

    return res.status(200).json("Conversation saved successfully");
  } catch (error) {
    console.log(error.message);
    return res.status(500).json(error.message);
  }
};
export const getConversation = async (req, res) => {
  try {
    const senderId = req.body.senderId;
    const receiverId = req.body.receiverId;
    console.log(typeof senderId);
    console.log(typeof receiverId);
    const data = await Conversation.findOne({
      members: { $all: [senderId, receiverId] },
    });
    console.log("get Data :" + data);
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json(error);
  }
};
