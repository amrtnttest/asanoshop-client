import { useState } from 'react'
import { useAppContext } from '../context/AppContext';
import toast from 'react-hot-toast';

const initialAddress = {
    firstName: '',
    lastName: '',
    street: '',
    city: '',
    state: '',
    zipcode: '',
    country: 'ایران',
    phone: ''
};

const InputField = ({ type, placeholder, name, handleChange, address }) => (
    <input
        className='w-full px-3 py-2.5 border border-gray-300 rounded-lg outline-none text-gray-700 focus:border-primary transition'
        type={type}
        placeholder={placeholder}
        name={name}
        onChange={handleChange}
        value={address[name]}
        required
    />
);

const Login = () => {
    const { setShowUserLogin, setUser, axios, navigate } = useAppContext();
    const [state, setState] = useState("login"); // login | register | address
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [address, setAddress] = useState(initialAddress);
    const [loading, setLoading] = useState(false);

    const handleAddressChange = (e) => {
        const { name, value } = e.target;
        setAddress((prev) => ({ ...prev, [name]: value }));
    };

    // مرحله ۱: ورود یا ثبت‌نام
    const onSubmitHandler = async (event) => {
        event.preventDefault();
        if (loading) return;
        setLoading(true);
        try {
            const { data } = await axios.post(`/api/user/${state}`, { name, email, password });
            if (data.success) {
                if (state === "register") {
                    toast.success("ثبت‌نام انجام شد! حالا آدرس خود را وارد کنید");
                    setState("address");
                } else {
                    setShowUserLogin(false);
                    setUser(data.user);
                    navigate('/');
                    toast.success("خوش آمدید!");
                }
            } else {
                toast.error(data.message || "خطا در عملیات");
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message || "خطا در ارتباط با سرور");
        } finally {
            setLoading(false);
        }
    }

    // مرحله ۲: ذخیره آدرس بعد از ثبت‌نام
    const onAddressSubmit = async (event) => {
        event.preventDefault();
        if (loading) return;
        setLoading(true);
        try {
            const authRes = await axios.get('/api/user/is-auth');
            if (!authRes.data.success) {
                toast.error("لطفاً دوباره وارد شوید");
                setState("login");
                return;
            }
            const loggedUser = authRes.data.user;
            setUser(loggedUser);

            const { data } = await axios.post('/api/address/add', {
                userId: loggedUser._id,
                address: { ...address, email: loggedUser.email }
            });
            if (data.success) {
                toast.success("آدرس با موفقیت ذخیره شد");
                setShowUserLogin(false);
                navigate('/');
            } else {
                toast.error(data.message || "خطا در ذخیره آدرس");
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message || "خطا در ارتباط با سرور");
        } finally {
            setLoading(false);
        }
    }

    const closeModal = () => setShowUserLogin(false);

    return (
        <div onClick={closeModal} className='fixed top-0 bottom-0 start-0 end-0 z-30 flex items-center text-sm text-gray-600 bg-black/50 overflow-y-auto'>
            <form onClick={e => e.stopPropagation()} onSubmit={state === "address" ? onAddressSubmit : onSubmitHandler} className="flex flex-col gap-4 m-auto items-start p-8 py-10 w-80 sm:w-[380px] rounded-2xl shadow-xl border border-gray-200 bg-white my-10">

                {/* عنوان */}
                <p className="text-2xl font-medium m-auto">
                    {state === "address" ? (
                        <><span className="text-primary">آدرس</span> خود را وارد کنید</>
                    ) : state === "register" ? (
                        <><span className="text-primary">ثبت‌نام</span> کاربر</>
                    ) : (
                        <><span className="text-primary">ورود</span> کاربر</>
                    )}
                </p>

                {/* مرحله ورود / ثبت‌نام */}
                {state !== "address" && (
                    <>
                        {state === "register" && (
                            <div className="w-full">
                                <p>نام</p>
                                <input
                                    onChange={(e) => setName(e.target.value)}
                                    value={name}
                                    placeholder="نام خود را وارد کنید"
                                    className="border border-gray-300 rounded-lg w-full p-2.5 mt-1 outline-primary"
                                    type="text"
                                    required
                                />
                            </div>
                        )}

                        <div className="w-full relative">
                            <input
                                onChange={(e) => setEmail(e.target.value)}
                                value={email}
                                placeholder="ایمیل خود را وارد کنید"
                                className="border border-gray-300 rounded-lg w-full p-2.5 ps-10 mt-1 outline-primary"
                                type="email"
                                required
                            />
                            <span className="absolute start-3 top-1/2 -translate-y-1/2 text-primary">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l9 6 9-6M4 6h16a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V7a1 1 0 011-1z" />
                                </svg>
                            </span>
                        </div>

                        <div className="w-full relative">
                            <input
                                onChange={(e) => setPassword(e.target.value)}
                                value={password}
                                placeholder="رمز عبور را وارد کنید"
                                className="border border-gray-300 rounded-lg w-full p-2.5 ps-10 mt-1 outline-primary"
                                type="password"
                                required
                            />
                            <span className="absolute start-3 top-1/2 -translate-y-1/2 text-primary">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 11c1.657 0 3 1.343 3 3v2a3 3 0 11-6 0v-2c0-1.657 1.343-3 3-3zM7 11V7a5 5 0 0110 0v4" />
                                </svg>
                            </span>
                        </div>

                        {state === "register" ? (
                            <p className="text-sm">
                                حساب دارید؟ <span onClick={() => setState("login")} className="text-primary cursor-pointer">وارد شوید</span>
                            </p>
                        ) : (
                            <p className="text-sm">
                                حساب ندارید؟ <span onClick={() => setState("register")} className="text-primary cursor-pointer">اینجا کلیک کنید</span>
                            </p>
                        )}

                        <button type="submit" disabled={loading} className="bg-primary hover:bg-primary-dull transition-all text-white w-full py-2.5 rounded-lg cursor-pointer font-medium disabled:opacity-60">
                            {loading ? "لطفاً صبر کنید..." : (state === "register" ? "ثبت‌نام" : "ورود")}
                        </button>
                    </>
                )}

                {/* مرحله آدرس بعد از ثبت‌نام */}
                {state === "address" && (
                    <>
                        <p className="text-sm text-gray-500 text-center">
                            برای اینکه سفارش‌هایتان به دستتان برسد، لطفاً آدرس خود را وارد کنید.
                        </p>

                        <div className="grid grid-cols-2 gap-3 w-full">
                            <InputField handleChange={handleAddressChange} address={address} name="firstName" type="text" placeholder="نام" />
                            <InputField handleChange={handleAddressChange} address={address} name="lastName" type="text" placeholder="نام خانوادگی" />
                        </div>

                        <InputField handleChange={handleAddressChange} address={address} name="street" type="text" placeholder="خیابان، کوچه، پلاک" />

                        <div className="grid grid-cols-2 gap-3 w-full">
                            <InputField handleChange={handleAddressChange} address={address} name="city" type="text" placeholder="شهر" />
                            <InputField handleChange={handleAddressChange} address={address} name="state" type="text" placeholder="استان" />
                        </div>

                        <div className="grid grid-cols-2 gap-3 w-full">
                            <InputField handleChange={handleAddressChange} address={address} name="zipcode" type="number" placeholder="کد پستی" />
                            <InputField handleChange={handleAddressChange} address={address} name="country" type="text" placeholder="کشور" />
                        </div>

                        <InputField handleChange={handleAddressChange} address={address} name="phone" type="text" placeholder="شماره تماس" />

                        <button type="submit" disabled={loading} className="bg-primary hover:bg-primary-dull transition-all text-white w-full py-2.5 rounded-lg cursor-pointer font-medium disabled:opacity-60 mt-2">
                            {loading ? "لطفاً صبر کنید..." : "ذخیره آدرس و ورود"}
                        </button>

                        <button type="button" onClick={() => setState("login")} className="text-sm text-gray-500 hover:text-gray-700 w-full text-center">
                            بعداً وارد می‌کنم
                        </button>
                    </>
                )}
            </form>
        </div>
    )
}

export default Login