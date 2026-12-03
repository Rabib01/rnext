import mongoose, {Schema} from "mongoose";

// Sala DBMS sob vule tule boshe asi and that was a relational database, unlike this stupid non-relational
// anyhow, how hard can this be ! 
// 

const schema = new Schema({
  name: {
    required: true,
    type: String
  },
  details: {
    required: true,
    type: String
  },
  location: {
    required: true,
    type: String
  },
  imageUrl: {
    required: true,
    type: String
  },
  interested_ids: {
    required: false,
    type: Array
  },
  going_ids: {
    required: false,
    type: Array
  },
  swgs: {
    required: false,
    type: Array
  }
});

// nullish coalescent use kortesi becuase mongoose.model() gives us something new everytime we call this ! mini cache type thing
export const eventModel = mongoose.models.events ?? mongoose.model("events", schema);
