import {
  defineArrayMember,
  defineField,
  defineType,
} from "sanity";
import { siteContentInitialValue } from "@/lib/siteContent";

const stringField = (name: string, title: string) =>
  defineField({ name, title, type: "string" });

const textField = (name: string, title: string) =>
  defineField({ name, title, type: "text" });

const stringListField = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "array",
    of: [defineArrayMember({ type: "string" })],
  });

const imageField = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "image",
    options: { hotspot: true },
  });

const recordListField = (
  name: string,
  title: string,
  fields: ReturnType<typeof defineField>[],
) =>
  defineField({
    name,
    title,
    type: "array",
    of: [
      defineArrayMember({
        type: "object",
        fields,
      }),
    ],
  });

export const schemaTypes = [
  defineType({
    name: "siteContent",
    title: "Website content",
    type: "document",
    initialValue: () => ({ ...siteContentInitialValue }),
    fields: [
      defineField({
        name: "hero",
        title: "Shared hero",
        type: "object",
        fields: [
          stringField("title", "Title"),
          textField("subtitle", "Subtitle"),
          imageField("backgroundImage", "Background image"),
        ],
      }),
      defineField({
        name: "home",
        title: "Home page",
        type: "object",
        fields: [
          stringListField("introduction", "Introduction paragraphs"),
          stringField("recruitmentTitle", "Recruitment heading"),
          stringListField("recruitment", "Recruitment paragraphs"),
        ],
      }),
      defineField({
        name: "investigator",
        title: "Principal investigator",
        type: "object",
        fields: [
          stringField("name", "Name"),
          stringField("title", "Role/title"),
          stringField("department", "Department"),
          imageField("photo", "Profile photo"),
          stringField("email", "Email"),
          textField("bio", "Biography"),
          textField("researchBio", "Research biography"),
          recordListField("education", "Education", [
            stringField("degree", "Degree"),
            stringField("years", "Years"),
            stringField("institution", "Institution"),
            stringField("advisor", "Advisor"),
            textField("dissertation", "Dissertation or notes"),
          ]),
          stringListField("experience", "Professional experience"),
          recordListField("honors", "Honors", [
            stringField("title", "Title"),
            stringField("years", "Years"),
            textField("description", "Description"),
          ]),
          recordListField("services", "Professional service", [
            stringField("title", "Role"),
            stringField("years", "Years"),
            textField("description", "Organization/details"),
          ]),
          defineField({
            name: "contact",
            title: "Contact information",
            type: "object",
            fields: [
              stringField("email", "Email"),
              stringField("phone", "Phone"),
              textField("address", "Address"),
            ],
          }),
        ],
      }),
      recordListField("publications", "Publications and patents", [
        defineField({
          name: "category",
          title: "Category",
          type: "string",
          options: {
            list: [
              "Journals",
              "Conference Papers",
              "Poster and Workshop Presentations",
              "Patents",
            ],
          },
        }),
        stringField("authors", "Authors"),
        textField("title", "Title"),
        textField("venue", "Journal, venue, or patent type"),
        textField("details", "Additional details"),
        stringField("link", "Publication URL"),
      ]),
      recordListField("researchAreas", "Research areas", [
        stringField("title", "Title"),
        textField("shortDescription", "Short description"),
        textField("description", "Full description"),
        stringListField("projects", "Related projects"),
      ]),
      recordListField("projects", "Projects", [
        stringField("title", "Title"),
        textField("description", "Short description"),
        textField("longDescription", "Full description"),
        imageField("image", "Project image"),
        stringField("duration", "Duration"),
        stringListField("team", "Team members"),
        defineField({
          name: "status",
          title: "Status",
          type: "string",
          options: { list: ["Active", "Completed", "Planned"] },
        }),
        stringField("link", "Project URL"),
      ]),
      recordListField("courses", "Courses", [
        stringField("term", "Term"),
        stringListField("courses", "Course names"),
      ]),
      recordListField("members", "Lab members", [
        stringField("name", "Name"),
        stringField("role", "Role"),
        imageField("photo", "Photo"),
        textField("bio", "Biography"),
        stringField("email", "Email"),
        stringField("website", "Website URL"),
        stringListField("researchInterests", "Research interests"),
      ]),
      recordListField("gallery", "Gallery", [
        stringField("title", "Title"),
        defineField({
          name: "images",
          title: "Images",
          type: "array",
          of: [defineArrayMember({ type: "image", options: { hotspot: true } })],
          options: { layout: "grid" },
        }),
        imageField("image", "Image (old, single)"),
        textField("description", "Description"),
        stringField("date", "Date"),
      ]),
      recordListField("schedule", "Activities", [
        defineField({
          name: "category",
          title: "Category",
          type: "string",
          options: { list: ["Events", "Achievements"], layout: "radio" },
        }),
        stringField("title", "Event title"),
        stringField("date", "Date"),
        stringField("time", "Time"),
        stringField("location", "Location"),
        textField("description", "Description"),
      ]),
    ],
  }),
];
