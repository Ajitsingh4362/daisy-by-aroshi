import mongoose from 'mongoose';
const schema = new mongoose.Schema({ code:String, type:{type:String,default:'flat'}, value:Number, minOrder:Number, active:{type:Boolean,default:true} }, { timestamps:true });
export default mongoose.models.Coupon || mongoose.model('Coupon', schema);
