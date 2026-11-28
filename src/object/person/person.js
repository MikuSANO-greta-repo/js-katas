/*
Créez une classe Person qui comporte :
- Un constructeur qui initialise trois propriétés dans cet ordre : name (string), age (nombre) et weeaboo (booléen).
- Une méthode introduce qui renvoie "My name is {name} and I am {age}", où {name} et {age} sont remplacés par leurs propriétés respectives.
- Une méthode greets qui reçoit un nom (name, string) en paramètre et renvoie "Hello {name}" si weeaboo est faux, et "Ohayou {name}-chan" si weeaboo est vrai.

Ensuite, créer une classe Hero qui hérite de Person :
- Un constructeur qui initialise une nouvelle propriété power (string).
- Lors de l'appel de introduce, en plus de la présentation classique, le héros devra indiquer son pouvoir : "My superpower is {power}".

Bonus : modifier la classe Person :
- Ajouter une méthode match qui reçoit une personne (Person) en paramètre et renvoie "it's a match" si les propriétés weeaboo actuels et de l'argument sont identiques et "it's not a match" sinon.

TODO :
- créer la classe Person et son constructeur
- créer la méthode introduce
- créer la méthode greets
- créer des instances de Person
- créer la classe Hero et son constructeur
- redéfinir la méthode introduce
- créer des instances de Hero
- Bonus : créer la méthode match

**日本語訳 :**

Person クラスを作成してください。内容は以下の通り :

- 3つのプロパティをこの順に初期化するコンストラクタ : name（文字列）、age（数値）、weeaboo（真偽値）
- introduce メソッド : "My name is {name} and I am {age}" を返すこと。{name} と {age} はそれぞれのプロパティの値に置き換える
- greets メソッド : 名前（name、文字列）をパラメータとして受け取り、weeaboo が false の場合は "Hello {name}" を、true の場合は "Ohayou {name}-chan" を返す

次に、Person を継承する Hero クラスを作成してください :

- 新しいプロパティ power（文字列）を初期化するコンストラクタ
- introduce の呼び出し時には、通常の自己紹介に加えて、ヒーローは自分の能力を示すこと : "My superpower is {power}"

ボーナス : Person クラスを修正してください :

- match メソッドを追加する。Person をパラメータとして受け取り、自分自身と引数の weeaboo プロパティが同じ値であれば "it's a match"、そうでなければ "it's not a match" を返す

**TODO（実装手順）:**
- Person クラスとそのコンストラクタを作成する
- introduce メソッドを作成する
- greets メソッドを作成する
- Person のインスタンスを生成する
- Hero クラスとそのコンストラクタを作成する
- introduce メソッドをオーバーライドする
- Hero のインスタンスを生成する
- ボーナス : match メソッドを作成する
*/

// Votre code ici !
class Person {
  constructor(name, age, weeaboo) {
    this.name = name;
    this.age = age;
    this.weeaboo = weeaboo;
  }

  introduce() {
    return `My name is ${this.name} and I am ${this.age}`;
  }

  greets(name) {
    return this.weeaboo ? `Ohayou ${name}-chan` : `Hello ${name}`;
  }

  match(param) {
    return this.weeaboo === param?.weeaboo
      ? "it's a match"
      : "it's not a match";
  }
}

class Hero extends Person {
  constructor(name, age, weeaboo, power) {
    super(name, age, weeaboo);
    this.power = power;
  }

  introduce() {
    return `${super.introduce()}, my superpower is ${this.power}!`;
  }
}

// Begin of tests
const assert = require("assert");
assert.strictEqual(typeof Person, "function", "Person class is undefined");
if (typeof Person === "function") {
  assert.strictEqual(new Person("John Doe", 30, false).name, "John Doe");
  assert.strictEqual(new Person("John Doe", 30, false).age, 30);
  assert.strictEqual(new Person("John Doe", 30, false).weeaboo, false);
  assert.strictEqual(
    typeof new Person().introduce,
    "function",
    "introduce method is undefined"
  );
  if (typeof new Person().introduce === "function") {
    assert.strictEqual(
      new Person("John Doe", 30, false).introduce(),
      "My name is John Doe and I am 30"
    );
  }
  assert.strictEqual(
    typeof new Person().greets,
    "function",
    "greets method is undefined"
  );
  if (typeof new Person().greets === "function") {
    assert.strictEqual(
      new Person("John Doe", 30, false).greets("Barbara"),
      "Hello Barbara"
    );
    assert.strictEqual(
      new Person("John Doe", 30, true).greets("Uzaki"),
      "Ohayou Uzaki-chan"
    );
  }
  assert.strictEqual(
    typeof new Person().match,
    "function",
    "match method is undefined"
  );
  if (typeof new Person().match === "function") {
    assert.strictEqual(
      new Person("John Doe", 30, false).match(
        new Person("Jane Doe", 30, false)
      ),
      "it's a match",
    );
    assert.strictEqual(
      new Person("John Doe", 30, true).match(new Person("Jane Doe", 30, false)),
      "it's not a match",
    );
    assert.strictEqual(
      new Person("John Doe", 30, true).match(new Person("Jane Doe", 30, true)),
      "it's a match",
    );
  }
}
assert.strictEqual(typeof Hero, "function", "Hero class is undefined");
if (typeof Hero === "function") {
  assert.strictEqual(
    new Hero("John Doe", 30, false, "Fire punch").name,
    "John Doe",
  );
  assert.strictEqual(new Hero("John Doe", 30, false, "Fire punch").age, 30);
  assert.strictEqual(
    new Hero("John Doe", 30, false, "Fire punch").weeaboo,
    false,
  );
  assert.strictEqual(
    new Hero("John Doe", 30, false, "Fire punch").power,
    "Fire punch",
  );
  assert.strictEqual(
    typeof new Hero().introduce,
    "function",
    "introduce method is undefined",
  );
  if (typeof new Hero().introduce === "function") {
    assert.strictEqual(
      new Hero("John Doe", 30, false, "Fire punch").introduce(),
      "My name is John Doe and I am 30, my superpower is Fire punch!",
    );
  }
}

// End of tests

console.log("🎉");
