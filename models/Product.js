import mongoose from 'mongoose';
const schema = new mongoose.Schema({ name:String, slug:{type:String,unique:true}, category:String, price:Number, salePrice:Number, stock:Number, description:String, images:[String], tags:[String], featured:Boolean, bestSeller:Boolean, active:{type:Boolean,default:true} }, { timestamps:true });
export default mongoose.models.Product || mongoose.model('Product', schema);
