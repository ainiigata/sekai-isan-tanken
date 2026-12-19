const fs = require("node:fs");
module.exports = palette => {
 const output={};
 for(const name of ["mines","craft","peace"]){
   if (fs.existsSync(__dirname+'/'+name+'.cjs'))Object.assign(output,require('./'+name+'.cjs')(palette));
 }
 return output;
};
