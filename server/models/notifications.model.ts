import { Schema, Model, model } from 'mongoose';

const notificationSchema = new Schema({
  email: String,
  date: Date
});

export const Notification = model('Notification', notificationSchema);
