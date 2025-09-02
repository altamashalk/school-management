import Link from 'next/link';

export default function Home() {
  return (
    <div className="container">
      <h1>School Management System</h1>
      <div className="links">
        <Link href="/addSchool"><button>Add New School</button></Link>
        <Link href="/showSchools"><button>View Schools</button></Link>
      </div>
    </div>
  );
}
