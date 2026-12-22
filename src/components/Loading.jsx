import React from 'react'
import { useAppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

const Loading = () => {
    const { navigate } = useAppContext();
    return (
        <div className="flex flex-col items-center justify-center h-[80vh]">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-600">در حال بارگذاری...</p>
        </div>
    )
}

export default Loading