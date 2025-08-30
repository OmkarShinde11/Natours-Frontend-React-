
export default function Button({children,onClick,type}) {
  return (
    <button className="bg-green-400 rounded-xl px-6 py-3 hover:bg-green-300 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-400 uppercase text-stone-100" onClick={onClick}>{children}</button>
  )
}
