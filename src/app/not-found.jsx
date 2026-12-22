import Link from 'next/link';
import React from 'react';

const NotFound = () => {
    return (
        <div className='h-screen flex flex-col justify-center items-center gap-4'>
            <h2 className='text-5xl font-bold'>This page is not found.</h2>
            <Link className='underline' href="/">
                <button className='btn bg-primary text-white'>Home</button>
            </Link>
        </div>
    );
};

export default NotFound;