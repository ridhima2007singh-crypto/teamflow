import mongoose from 'mongoose';
const projectSchema = new mongoose.Schema({name:{type:String,required:true,trim:true},description:{type:String,default:''},owner:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},members:[{type:mongoose.Schema.Types.ObjectId,ref:'User'}],status:{type:String,enum:['Planning','Active','Completed'],default:'Active'}},{timestamps:true});
export default mongoose.model('Project',projectSchema);
