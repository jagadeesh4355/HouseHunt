const mongoose = require('mongoose');

const connectionOfDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};

module.exports = connectionOfDb;