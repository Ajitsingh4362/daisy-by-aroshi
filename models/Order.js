import mongoose from 'mongoose';
const schema = new mongoose.Schema({ customer:Object, items:[Object], total:Number, paymentMethod:{type:String,default:'COD'}, paymentStatus:{type:String,default:'Pending'}, orderStatus:{type:String,default:'Pending'}, paymentScreenshot:String, notes:String }, { timestamps:true });
export default mongoose.models.Order || mongoose.model('Order', schema);
