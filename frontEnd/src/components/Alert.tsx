
interface AlertProps {
  message: string;
  type: "success" | "error";
}

function Alert({ message, type }: AlertProps) {

  return (
    <div className={`w-[98vw] ${type === "success" ? "bg-green-500" : "bg-red-500"} rounded-lg pl-8 py-6 mt-2 flex items-center`}>
      <p className='font-dm-sans text-white'>{message}</p>
    </div>
  )
}

export default Alert