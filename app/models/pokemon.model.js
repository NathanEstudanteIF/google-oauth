const PokemonModel = (sequelize, DataTypes) => {
    const Pokemon = sequelize.define("pokemon", {
    id: {
      primaryKey: true,
      type: DataTypes.STRING,
    },
    name: {
      type: DataTypes.STRING
    }
    })

    return Pokemon;
}

export default PokemonModel;