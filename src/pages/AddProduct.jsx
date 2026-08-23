import { useForm } from "react-hook-form";
import useStore from '../Store/Store'

function AddProduct() {
    const addProduct = useStore((state) => state.addProduct)
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    const onSubmit = (data) => {
        addProduct(data);
    };

    return (
        <div className="flex justify-center mt-10">
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="w-96 p-6 bg-white shadow-2xl rounded-lg"
        >
            <h2 className="text-2xl font-bold text-center mb-6">
            Add Product
            </h2>

            <div className="mb-4">
            <label className="block mb-1 font-medium">
                Product ID
            </label>

            <input
                type="text"
                placeholder="Enter product ID"
                {...register("id", { required: "ID is required" })}
                className="w-full border border-gray-300 rounded-md p-2"
            />

            {errors.id && (
                <p className="text-red-500 text-sm mt-1">
                {errors.id.message}
                </p>
            )}
            </div>

            <div className="mb-4">
            <label className="block mb-1 font-medium">
                Product Name
            </label>

            <input
                type="text"
                placeholder="Enter product name"
                {...register("name", { required: "Name is required" })}
                className="w-full border border-gray-300 rounded-md p-2"
            />

            {errors.name && (
                <p className="text-red-500 text-sm mt-1">
                {errors.name.message}
                </p>
            )}
            </div>

            <div className="mb-4">
            <label className="block mb-1 font-medium">
                Rating
            </label>

            <input
                type="number"
                placeholder="Enter rating (1-5)"
                {...register("rating", {
                required: "Rating is required",
                valueAsNumber: true,
                min: {
                    value: 1,
                    message: "Rating must be at least 1",
                },
                max: {
                    value: 5,
                    message: "Rating cannot be more than 5",
                },
                })}
                className="w-full border border-gray-300 rounded-md p-2"
            />

            {errors.rating && (
                <p className="text-red-500 text-sm mt-1">
                {errors.rating.message}
                </p>
            )}
            </div>

            <div className="mb-6">
            <label className="block mb-1 font-medium">
                Price
            </label>

            <input
                type="number"
                placeholder="Enter price"
                {...register("price", {
                required: "Price is required",
                valueAsNumber: true,
                min: {
                    value: 0,
                    message: "Price cannot be negative",
                },
                })}
                className="w-full border border-gray-300 rounded-md p-2"
            />

            {errors.price && (
                <p className="text-red-500 text-sm mt-1">
                {errors.price.message}
                </p>
            )}
            </div>

            <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600"
            >
            Add Product
            </button>
        </form>
        </div>
    );
}

export default AddProduct;