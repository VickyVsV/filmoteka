/* import { useEffect, useState } from "react"; */

export const Test = () => {
  /* const age = 20;
  const user = {
    name: "Fiwi",
    age: 10,
    gender: "male",
    relatives: {
      mother: "Apple",
      father: "Cake"
    }
  
  } */
  //деструктуризация объекта
  /* const {mother, father} = user.relatives;
  const {name="Coffee", age: age2, gender} = user;
  console.log(name, father, age2, age); */

  //деструктуризация массива
  /* const arr = [1, 2, 4, 8, 55];
  const [, , third] = arr;
  console.log(third); */

  /* const [arr1, setArr1] = useState(150);
  const [arr2, setArr2] = useState(0);

  const handleClick1 = () => {
    setArr1(arr1 + 1);
  };
  const handleClick2 = () => {
    setArr2(arr2 + 1);
  };

  useEffect (()=> {
    console.log("WORDS");
  }, [arr1, arr2]) */

  const animal = {
    name: "Cat",
    length: 4,
  };

  const cat = Object.create(animal);
  cat.name = "Dog";
  console.log(Object.prototype.hasOwnProperty.call(cat, 'length'));
  return (
    <>
      {/* <button type="button" onClick={handleClick1}>1</button>
      <div>{arr1}</div>
      <button type="button" onClick={handleClick2}>2</button>
      <div>{arr2}</div> */}
    </>
  );
};
