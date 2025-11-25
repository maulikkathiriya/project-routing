import { useState } from 'react';

function Demo(props) {
    return (
        <div className="w-100 p-5 flex justify-center items-center">
            <div className="flex flex-col justify-center items-center gap-3 bg-white p-5 rounded shadow-md max-w-md text-center">
                <img src={props.img} alt=""  className="w-40 h-40  rounded-full animate-pulse"/>
                <h1 className="font-bold text-xl transform-flat">{props.name}</h1>
                <p className="text-gray-700">{props.title}</p>
                <button className="bg-blue-500 text-white px-4 py-2 rounded  hover:bg-amber-400">
                    {props.btn}
                </button>
            </div>
        </div>
    )
}
export default Demo;