import { useState } from "react";
import { useAppContext } from "../../context/AppContext";
import { toast } from "react-hot-toast";

function ProductList() {
    const { products, currency, axios, fetchProducts } = useAppContext();
    const [editState, setEditState] = useState({});

    const handleEdit = (id, quantity) => {
        setEditState((prev) => ({
            ...prev,
            [id]: { value: quantity, editing: true },
        }));
    };

    const handleChange = (id, value) => {
        setEditState((prev) => ({
            ...prev,
            [id]: { ...prev[id], value },
        }));
    };

    const handleCancel = (id, quantity) => {
        setEditState((prev) => ({
            ...prev,
            [id]: { value: quantity, editing: false },
        }));
    };

    const handleUpdate = async (id) => {
        try {
            const { value } = editState[id];
            const { data } = await axios.post("/api/product/stock", {
                id,
                quantity: parseInt(value, 10),
            });
            if (data.success) {
                toast.success("موجودی به‌روزرسانی شد");
                setEditState((prev) => ({
                    ...prev,
                    [id]: { ...prev[id], editing: false },
                }));
                fetchProducts();
            } else {
                toast.error(data.message);
            }
        } catch (err) {
            toast.error(err.message);
        }
    };

    return (
        <div className="no-scrollbar flex-1 h-[95vh] overflow-y-scroll flex flex-col justify-between">
            <div className="w-full md:p-10 p-4">
                <h2 className="pb-4 text-lg font-medium">همه محصولات</h2>
                <div className="flex flex-col items-center max-w-4xl w-full overflow-hidden rounded-md bg-white border border-gray-500/20">
                    <table className="md:table-auto table-fixed w-full overflow-hidden">
                        <thead className="text-gray-900 text-sm text-start">
                            <tr>
                                <th className="px-4 py-3 font-semibold truncate">محصول</th>
                                <th className="px-4 py-3 font-semibold truncate">دسته‌بندی</th>
                                <th className="px-4 py-3 font-semibold truncate hidden md:block">قیمت فروش</th>
                                <th className="px-4 py-3 font-semibold truncate">موجودی</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm text-gray-500">
                            {products.map((product) => {
                                const state = editState[product._id] || {
                                    value: product.quantity,
                                    editing: false,
                                };

                                return (
                                    <tr key={product._id} className="border-t border-gray-500/20">
                                        <td className="md:px-4 ps-2 md:ps-4 py-3 flex items-center space-x-3 truncate">
                                            <div className="border border-gray-300 rounded overflow-hidden">
                                                <img src={product.images[0]} alt="محصول" className="w-16" />
                                            </div>
                                            <span className="truncate max-sm:hidden w-full">{product.name}</span>
                                        </td>
                                        <td className="px-4 py-3">{product.category}</td>
                                        <td className="px-4 py-3 max-sm:hidden">
                                            {currency}
                                            {product.offerPrice}
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-2">
                                                <input
                                                    type="number"
                                                    min="0"
                                                    value={state.value}
                                                    onChange={(e) => handleChange(product._id, e.target.value)}
                                                    onFocus={() => handleEdit(product._id, product.quantity)}
                                                    className="w-20 px-2 py-1 border border-gray-400 rounded outline-none text-center"
                                                />
                                                {state.editing && (
                                                    <div className="flex gap-2">
                                                        <button
                                                            onClick={() => handleUpdate(product._id)}
                                                            className="px-3 py-1 bg-primary hover:bg-primary-dull text-white cursor-pointer rounded-[5px]"
                                                        >
                                                            به‌روزرسانی
                                                        </button>
                                                        <button
                                                            onClick={() => handleCancel(product._id, product.quantity)}
                                                            className="px-3 py-1 bg-gray-500 text-white rounded-[5px] cursor-pointer"
                                                        >
                                                            انصراف
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default ProductList;