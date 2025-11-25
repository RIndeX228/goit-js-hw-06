class Storage {
  #items;
constructor(array) {
  this.#items = array
};
getItems() {
  return this.#items;
};
addItem(item) {
  this.#items.push(item);
};
removeItem(item) {
  if (this.#items.indexOf(item) > -1) {
  this.#items.splice(this.#items.indexOf(item), 1);
  }
}
};

const storage = new Storage(["Nanitoids", "Prolonger", "Antigravitator"]);
console.log(storage.getItems()); // ["Nanitoids", "Prolonger", "Antigravitator"]

storage.addItem("Droid");
console.log(storage.getItems()); // ["Nanitoids", "Prolonger", "Antigravitator", "Droid"]

storage.removeItem("Prolonger");
console.log(storage.getItems()); // ["Nanitoids", "Antigravitator", "Droid"]

storage.removeItem("Scaner");
console.log(storage.getItems()); // ["Nanitoids", "Antigravitator", "Droid"]
console.log("\n");
