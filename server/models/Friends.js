import mongoose from "mongoose";

const FriendSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    }, 
    age: {
        type: Number,
        required: true,
    },

    description: {
        type: String, 
        required: false,
    },
})

const FriendModel = mongoose.model("friends", FriendSchema);
export default FriendModel;