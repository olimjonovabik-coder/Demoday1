// import {
//   Card,
//   CardBody,
//   Typography,
//   Input,
//   Button
// } from "@material-tailwind/react";

// import { useForm } from "react-hook-form";
// import { useNavigate } from "react-router-dom";
// import { useMutation, useQueryClient } from "@tanstack/react-query";
// import instance from "../utils/axios";

// function AddUser() {

//   const { register, handleSubmit, reset } = useForm();
//   const navigate = useNavigate();
//   const queryClient = useQueryClient();

//   const addProduct = useMutation({
//     mutationFn: (data) => instance.post("/input", data),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ["input"] });
//       reset();
//       navigate("/");
//     }
//   });

//   function onSubmit(data) {
//     if (addProduct.isPending) return;
//     addProduct.mutate(data);
//   }

//   return (
//     <div className="min-h-screen w-full flex items-center justify-center px-4 py-10 bg-gradient-to-br from-black via-gray-900 to-orange-600">

//       <Card className="w-full max-w-md bg-black/80 backdrop-blur-lg border border-orange-500 shadow-2xl">

//         <CardBody>

//           <Typography
//             variant="h4"
//             className="mb-6 text-center text-orange-500 font-bold"
//           >
//             Add Product
//           </Typography>

//           <form
//             onSubmit={handleSubmit(onSubmit)}
//             className="flex flex-col gap-4"
//           >

//             <Input
//               label="Product Image"
//               color="orange"
//               {...register("image")}
//             />

//             <Input
//               label="Title"
//               color="orange"
//               {...register("title")}
//             />

//             <Input
//               label="Price"
//               type="number"
//               color="orange"
//               {...register("price")}
//             />

//             <Input
//               label="Description"
//               color="orange"
//               {...register("description")}
//             />

//             <Button
//               type="submit"
//               disabled={addProduct.isPending}
//               fullWidth
//               className="mt-2 bg-gradient-to-r from-orange-500 to-orange-700"
//             >
//               {addProduct.isPending ? "Adding..." : "Add Product"}
//             </Button>

//           </form>

//         </CardBody>

//       </Card>

//     </div>
//   );
// }

// export default AddUser;


import {
  Card,
  CardBody,
  Typography,
  Input,
  Button
} from "@material-tailwind/react";

import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import instance from "../utils/axios";

function AddUser() {

  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const addProduct = useMutation({
    mutationFn: (data) => instance.post("/input", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["input"] });
      reset();
      navigate("/");
    }
  });

  function onSubmit(data) {
    if (addProduct.isPending) return;
    addProduct.mutate(data);
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center px-3 sm:px-6 lg:px-8 py-8 sm:py-10 bg-gradient-to-br from-black via-gray-900 to-orange-600">

      <Card className="w-full max-w-sm sm:max-w-md lg:max-w-lg bg-black/80 backdrop-blur-lg border border-orange-500 shadow-2xl">

        <CardBody className="p-5 sm:p-7">

          <Typography
            variant="h4"
            className="mb-6 text-center text-orange-500 font-bold text-xl sm:text-2xl"
          >
            Add Product
          </Typography>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-4"
          >

            <Input
              label="Product Image"
              color="orange"
              {...register("image")}
            />

            <Input
              label="Title"
              color="orange"
              {...register("title")}
            />

            <Input
              label="Price"
              type="number"
              color="orange"
              {...register("price")}
            />

            <Input
              label="Description"
              color="orange"
              {...register("description")}
            />

            <Button
              type="submit"
              disabled={addProduct.isPending}
              fullWidth
              className="mt-2 bg-gradient-to-r from-orange-500 to-orange-700"
            >
              {addProduct.isPending ? "Adding..." : "Add Product"}
            </Button>

          </form>

        </CardBody>

      </Card>

    </div>
  );
}

export default AddUser;