
//  to remove the _id and turn it into id
//  er pore event map kora hoise ! 
export const replaceMongoIdInArray = (array) => {
    const mappedArray = array.map(item => {
      return {
        id: item._id.toString(),
        ...item
      }
        // what the fuck is this line used for ? eita pore test korte hobe ! 
    }).map(({_id, ...rest}) => rest);

    return mappedArray;
  }

  export const replaceMongoIdInObject = (obj) => {
      //  ??? 
    const {_id, ...updatedObj} = {...obj, id: obj._id.toString()};
   return updatedObj;
  }
