export default function Buttons({is24Hour, onChangeFormat}){
    return<div className="flex justify-center mt-14">
        <button onClick={() =>onChangeFormat(true)} className="border border-gray-500 rounded-md w-24 h-10 mr-2 hover:bg-blue-200 hover:font-bold hover:border-blue-500 hover:border-2">24-hour</button>
        <button onClick={() =>onChangeFormat(false)}className="border border-gray-500 rounded-md w-24 h-10 hover:bg-blue-200 hover:font-bold hover:border-blue-500 hover:border-2">12-hour</button>
    </div>
}