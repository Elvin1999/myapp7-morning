// import React, { useEffect, useMemo, useState } from "react";

// export default function AppTest() {
//   const [product, setProduct] = useState({
//     name: "",
//     price: 0,
//     quantity: 1,
//   });

//   const [total, setTotal] = useState(0);
//   const [subTotal, setSubTotal] = useState(0);

//   const [products, setProducts] = useState([
//     {
//       name: "Samsung TV",
//       price: 18000,
//       quantity: 20,
//     },
//     {
//       name: "Apple Mac",
//       price: 3240,
//       quantity: 35,
//     },
//   ]);

//   const handleAddProduct = () => {
//     setProducts([...products, product]);
//     setProduct({ name: "", price: 0, quantity: 1 });
//   };

//   useEffect(() => {
//     console.log("Product changed");
//   }, [product]);

//   const totalResult = useMemo(() => {
//     console.log("Use memo called");
//     let sum = 0;
//     products.forEach((p) => {
//       sum += p.price * p.quantity;
//     });
//     return sum;
//   }, [products]);

//   //   useEffect(() => {
//   //     console.log("Use effect called");
//   //     let sum = 0;
//   //     products.forEach(
//   //       (p) => {
//   //         sum += p.price * p.quantity;
//   //         calculateTotalBudget();
//   //       }
//   //     );
//   //   },[products]);

//   const handleInput = (e) => {
//     const { name, value } = e.target;

//     setProduct({
//       ...product,
//       [name]: value,
//     });
//   };

// //   const calculateTotalBudget = () => {
// //     console.log("calculated");
// //     let sum = 0;
// //     products.forEach((p) => {
// //       sum += p.price * p.quantity;
// //     });
// //     setTotal(sum);
// //   };

//   return (
//     <div style={{ display: "flex" }}>
//       <section style={{ width: "50%", padding: "10px" }}>
//         <h1>Total : {totalResult}</h1>
//         <section>
//           <label>
//             Product{" "}
//             <input
//               type="text"
//               name="name"
//               value={product.name}
//               onChange={handleInput}
//             />
//           </label>
//         </section>

//         <section>
//           <label>
//             Price
//             <input
//               type="number"
//               name="price"
//               value={product.price}
//               onChange={handleInput}
//             />
//           </label>
//         </section>
//         <section>
//           <label>
//             Quantity
//             <input
//               type="number"
//               name="quantity"
//               value={product.quantity}
//               onChange={handleInput}
//             />
//           </label>
//         </section>
//         <section>
//           <button onClick={handleAddProduct}>Add new product</button>
//         </section>
//       </section>
//       <section style={{ width: "50%", padding: "10px" }}>
//         {products &&
//           products.map((p, index) => (
//             <div
//               key={index}
//               style={{ border: "2px solid springgreen", padding: "6px" }}
//             >
//               <h2>Product {p.name}</h2>
//               <h2>Price {p.price}$</h2>
//               <h2>Quantity {p.quantity}</h2>
//             </div>
//           ))}
//       </section>
//     </div>
//   );
// }

// import React, { useCallback } from "react";

// export default function AppTest() {
//   // function A(){

//   // }

//   // const myFunc=()=>{

//   // }

//   const handleClick = useCallback(() => {

//   }, []);
//   return <div></div>;
// }

import React, { memo, useState } from "react";

const Child = memo(function Child({ name }) {
  console.log("Child rendered");

  return <h2>{name}</h2>;
});

export default function AppTest() {
  const [count, setCount] = useState(0);
  console.log("Parent rendered");
  return (
    <>
      <h1>{count}</h1>

      <button onClick={() => setCount(count + 1)}>Increment</button>

      <Child name="Elvin" />
    </>
  );
}
