import Link from "next/link";

export default function Navbar () {
    return <div>
        <ul>
            <li className="flex gap-5">
                <Link href='/' >Home</Link>
                <Link href='/about' >About</Link>
                <Link href='/service' >Service</Link>
                <Link href='/contact' >Contact</Link>
            </li>
        </ul>
    </div>
}