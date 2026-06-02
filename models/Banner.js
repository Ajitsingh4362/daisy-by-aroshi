import mongoose from 'mongoose';
const schema = new mongoose.Schema({ title:String, subtitle:String, image:String, link:String, active:{type:Boolean,default:true}, sort:Number }, { timestamps:true });
export default mongoose.models.Banner || mongoose.model('Banner', schema);
