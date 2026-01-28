// const addProduct = async (req, res) => {
//   try {
//     const {
//       name,
//       description,
//       price,
//       category,
//       subCategory,
//       sizes,
//       bestseller,
//     } = req.body;

//     // Defensive access using optional chaining
//     const image1 = req.files?.image1?.[0] || null;
//     const image2 = req.files?.image2?.[0] || null;
//     const image3 = req.files?.image3?.[0] || null;
//     const image4 = req.files?.image4?.[0] || null;

//     // Log everything for debugging
//     console.log("Body:", { name, description, price, category, subCategory, sizes, bestseller });
//     console.log("Files:", { image1, image2, image3, image4 });

//     // Validate required fields
//     if (!image1 || !image2 || !image3 || !image4) {
//       return res.status(400).json({
//         success: false,
//         message: "One or more image fields are missing",
//       });
//     }

//     // Proceed with saving product
//     const productData = {
//       name,
//       description,
//       price,
//       category,
//       subCategory,
//       sizes,
//       bestseller,
//       images: [image1.filename, image2.filename, image3.filename, image4.filename],
//     };

//     // You can now save productData to DB or process it further
//     return res.status(200).json({
//       success: true,
//       message: "Product received",
//       data: productData,
//     });
//   } catch (error) {
//     console.error("Add Product Error:", error);
//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };
