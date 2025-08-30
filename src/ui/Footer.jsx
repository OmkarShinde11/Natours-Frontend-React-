import Logo from "./Logo";
export default function Footer() {
  return (
    <div className="flex w-dvw justify-between border-2 px-10 py-4">
    <Logo src='https://natours-xbsh.onrender.com/img/logo-green.png' type='footer'/>
    <div>
      <p>© by Omkar Shinde. All rights reserved.</p>
    </div>
    </div>
  )
}
