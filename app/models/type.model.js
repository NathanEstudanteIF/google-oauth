const TypesModel = (sequelize, DataTypes) => {
    const Types = sequelize.define("types", {
    name: {
      type: DataTypes.STRING
    }
    })

    return Types;
}
 
export default TypesModel;