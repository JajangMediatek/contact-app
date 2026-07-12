const yargs = require('yargs');
const contacts = require('./contacts')

yargs.command({
  command: 'add',
  describe: 'Menambahkan kontak baru',
  builder: {
    nama: {
      describe: 'nama lengkap',
      demandOption: true,
      type: 'string',
    },
    email: {
      describe: 'Menambahkan email baru',
      demandOption: false,
      type: 'string',
    },
    noHP: {
      describe: 'Menambahkan Nomor baru',
      demandOption: true,
      type: 'string',
    }
  },
  handler(argv) {
    contacts.simpanContact(argv.nama, argv.email, argv.noHP)
  }
})

yargs.parse();


// const contacts = require('./contacts.js')

// const main = async () => {
//   const nama = await contacts.tulisPertanyaan("masukkan nama : ");
//   const email = await contacts.tulisPertanyaan("masukkan email : ");
//   const noHp = await contacts.tulisPertanyaan("masukkan noHp : ");

//   contacts.simpanContact(nama, email, noHp);
// }

// main();
