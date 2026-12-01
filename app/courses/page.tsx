import { courses } from "@/lib/courses";
import AssistantHero from "@/components/AssistantHero";
import CourseNodes from "@/components/CourseNodes";

// Only the fields the path needs cross to the client — importing the whole
// course list there would bundle every lesson's content into the page JS.
export default function CoursesPage() {
  const items = courses.map((c) => ({
    slug: c.slug,
    title: c.title,
    blurb: c.blurb,
    count: c.lessons.length,
    comingSoon: c.comingSoon,
  }));

  return (
    <>
      <AssistantHero />
      <h1>Pick a course</h1>
      <p className="lede">Start anywhere. You can skip what you already know.</p>
      <CourseNodes items={items} />
    </>
  );
}
