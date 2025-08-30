export default function Logo({src,type}) {
    if(type === 'header')
    return (
        <div>
            <img src={src} className="bg-transparent w-24 h-24/"/>
        </div>
    )
    if(type==='footer')
    return (
        <div>
            <img src={src} className="w-[150px] bg-transparent/"/>
        </div>
    ) 

}
