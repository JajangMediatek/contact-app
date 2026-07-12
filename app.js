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
}).demandCommand();

// menampilkan daftar kontak
yargs.command({
  command: 'list',
  describe: 'menampilkan daftar nama & noHP kontak',
  handler() {
    contacts.listContact();
  }
});

// menampilkan detail kontak
yargs.command({
  command: 'detail',
  describe: 'menampilkan detail kontak',
  builder: {
    nama: {
      describe: 'nama lengkap',
      demandOption: true,
      type: 'string',
    },
  },
  handler(argv) {
    contacts.detailContact(argv.nama);
  }
});

// menghapus kontak berdasarkan nama
yargs.command({
  command: 'delete',
  describe: 'menghapus kontak',
  builder: {
  nama: {
    describe: 'nama lengkap',
    demandOption: true,
    type: 'string',
    },
  },
  handler(argv) {
    contacts.deleteContact(argv.nama);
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
