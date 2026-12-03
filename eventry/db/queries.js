import { eventModel } from "@/models/event-models"
import { replaceMongoIdInArray, replaceMongoIdInObject } from "@/utils/data-util";

async function getAllEvents() {
    // allEvents is for .mapping of all events in the UI.
    // _id durr korar jonno we are going to be using a utility function just to remove this private field !
    const allEvents = await eventModel.find().lean();
    return replaceMongoIdInArray(allEvents);
}

async function getEventById(eventId) {
    // abar ei bocho _id change korte hobe ! 
    const event = await eventModel.findById(eventId).lean();
    return replaceMongoIdInObject(event);
}

export {
    getAllEvents,
    getEventById
}
