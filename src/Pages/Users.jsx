import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Typography,
  Button
} from "@material-tailwind/react";

import { motion, AnimatePresence } from "framer-motion";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import instance from "../utils/axios";

function Users() {

  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["input"],
    queryFn: async () => {
      const res = await instance.get("/input");
      return res.data;
    }
  });

  const deleteProduct = useMutation({
    mutationFn: (id) => instance.delete(`/input/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries(["input"]);
    }
  });

  if (isLoading)
    return (
      <div className="flex items-center justify-center min-h-screen">
        <h2 className="text-orange-500 text-xl animate-pulse">
          Loading...
        </h2>
      </div>
    );

  return (
    <motion.div
      className="min-h-screen px-4 py-8 sm:px-6 lg:px-10 bg-gradient-to-br from-black via-gray-900 to-orange-600"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
    >

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

        <AnimatePresence>
          {data.map((product) => (

            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.4 }}
              whileHover={{ scale: 1.04 }}
            >

              <Card className="shadow-2xl bg-black/80 border border-orange-500 h-full flex flex-col">

                <CardHeader floated={false} className="h-48 sm:h-52 md:h-56">
                  <img
                    src={product.image}
                    alt="product"
                    className="h-full w-full object-cover rounded-t-lg"
                  />
                </CardHeader>

                <CardBody className="flex-grow">

                  <Typography
                    variant="h5"
                    className="mb-2 text-orange-500 font-semibold line-clamp-1"
                  >
                    {product.title}
                  </Typography>

                  <Typography
                    className="text-sm text-gray-300 line-clamp-2"
                  >
                    {product.description}
                  </Typography>

                  <Typography className="mt-3 font-bold text-white text-lg">
                    ${product.price}
                  </Typography>

                </CardBody>

                <CardFooter className="pt-0">

                  <Button
                    fullWidth
                    className="bg-gradient-to-r from-orange-500 to-orange-700 hover:from-orange-600 hover:to-orange-800"
                    onClick={() => deleteProduct.mutate(product.id)}
                  >
                    Delete
                  </Button>

                </CardFooter>

              </Card>

            </motion.div>                                 
          ))}
        </AnimatePresence>

      </div>
    </motion.div>
  );
}

export default Users;