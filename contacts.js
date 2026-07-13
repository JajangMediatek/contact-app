const fs = require("node:fs");
const chalk = require("chalk")
const validator = require("validator");
const { json } = require("node:stream/consumers");
// const readline = require("readline");

// const rl = readline.createInterface({
//   input: process.stdin,
//   output: process.stdout,
// });

// membuat folder data jika belum ada
const dirPath = './data';
if (!fs.existsSync(dirPath)) {
  fs.mkdirSync(dirPath)
}

// membuat file data jika belum anda
const dataPath = './data/contact.json'
if (!fs.existsSync(dataPath)) {
  fs.writeFileSync(dataPath, '[]', "utf-8")
}

// const tulisPertanyaan = (pertanyaan) => {
//   return new Promise((resolve, reject) => {
//     rl.question(pertanyaan, (nama) => {
//       resolve(nama);
//     });
//   });
// };
//

const loadContact = () => {
  const file = fs.readFileSync("data/contact.json", "utf-8");
  const contacts = JSON.parse(file);
  return contacts
}

const simpanContact = (nama, email, noHP) => {
  const contact = { nama, email, noHP };
  // const file = fs.readFileSync("data/contact.json", "utf-8");
  // const contacts = JSON.parse(file);
  const contacts = loadContact();

  // cek duplikat
  const duplikat = contacts.find((contact) => contact.nama === nama);
  if (duplikat) {
    console.log(chalk.red.inverse.bold("kontak sudah terdaftar, gunakan nama lain!"))
    return false;
  }

  // cek email
  if (email) {
    if (!validator.isEmail(email)) {
      console.log(chalk.red.inverse.bold("Email tidak valid!"))
      return false;
    }
  }

  // cek noHP
  if (!validator.isMobilePhone(noHP, "id-ID")) {
    console.log(chalk.red.inverse.bold("Nomor Hp tidak valid!"))
    return false;
  }

  contacts.push(contact);

  fs.writeFileSync("data/contact.json", JSON.stringify(contacts));
  console.log(chalk.green.inverse.bold("terimakasih sudah memasukkan data"));
}

const listContact = () => {
  const contacts = loadContact()
  if (contacts.length === 0) {
    console.log(chalk.red.inverse.bold("belum ada kontak tersimpan!"))
    return false;
  }
  console.log(chalk.blue.inverse.bold("Daftar kontak : "));
  contacts.forEach((contact, i) => {
    console.log(`${i + 1}. ${contact.nama} - ${contact.noHP}`)
  })
};

const detailContact = (nama) => {
  const contacts = loadContact()

  const contact = contacts.find(
    (contact) => contact.nama.toLowerCase() === nama.toLowerCase()
  );

  if (!contact) {
    console.log(chalk.red.inverse.bold(`${nama} tidak ditemukan`));
    return false;
  }

  console.log(chalk.green.inverse.bold(contact.nama));
  console.log(contact.noHp);
  if (contact.email) {
    console.log(contact.email);
  }

};

// delete contact
const deleteContact = (nama) => {
  const contacts = loadContact();
  const newContacts = contacts.filter(
    (contact) => contact.nama.toLowerCase() != nama.toLowerCase())


  if (contacts.length === newContacts.length) {
    console.log(chalk.red.inverse.bold(`${nama} tidak ditemukan`));
    return false;
  }

  fs.writeFileSync("data/contact.json", JSON.stringify(newContacts));
  console.log(chalk.green.inverse.bold(`data kontak ${nama} berhasil di hapus`));
};

module.exports = { simpanContact, listContact, detailContact, deleteContact }
