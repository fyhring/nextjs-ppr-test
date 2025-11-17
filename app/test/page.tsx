import { Suspense } from "react";
import HelloWorldComponent from "../components/HelloWorldComponent";
import Skeleton from "../components/Skeleton";

export default async function Test() {
  'use cache'; // Will opt out of PPR for this page..
  
  return (
    <div className="my-8">
        <HelloWorldComponent />

        <div className="h-12"></div>
            
        <Suspense fallback={
          <>
            <Skeleton className="w-[100%] h-8" />
            <Skeleton className="w-[80%] h-4" />
            <Skeleton className="w-[80%] h-4" />
          </>
        }>
          <DynamicContent />
        </Suspense>
    </div>
  );
}


async function DynamicContent() {
  const res = await fetch('https://swapi.dev/api/people');
  const people = await res.json();

  // wait some moar timez..
  await new Promise((resolve) => setTimeout(resolve, 3000));

  return (
    <pre><code>{JSON.stringify(people.results, null, 2)}</code></pre>
  );
}
