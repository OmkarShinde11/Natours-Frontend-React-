import { Link } from "react-router-dom";

export default function LinkButton({children,to,type,onClick}) {
  if(type==='Primary'){
    return (
      <Link className="text-stone-200 uppercase border border-slate-50 rounded-xl px-3 py-3" to={to}>{children}</Link>
    )
  };
  if(type==='click'){
    return (
      <Link onClick={onClick} className="text-stone-200 uppercase border border-slate-50 rounded-xl px-3 py-3">{children}</Link>
    )
  };
  if(type === 'Secondary'){
    return (<Link className="text-slate-50 uppercase" to={to}>{children}</Link>)
  }
  return (
    <Link className="text-stone-200 uppercase" to={to}>{children}</Link>
  )
}
