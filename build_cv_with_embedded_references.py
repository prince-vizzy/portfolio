from pypdf import PdfReader, PdfWriter
from pypdf.generic import ArrayObject, DictionaryObject, NameObject

CV_SOURCE = "Victory_Kanake_CV.pdf"
JKUAT_SOURCE = "public/jkuat-reference.pdf"
MAYERFIELD_SOURCE = "public/mayerfield-reference.pdf"
OUTPUT = "Victory_Kanake_CV-complete-with-references.pdf"

CV_PAGES = len(PdfReader(CV_SOURCE).pages)  # the reference PDFs are appended after the CV pages
JKUAT_PAGE = CV_PAGES
MAYERFIELD_PAGE = CV_PAGES + 1

LINK_TARGETS = {
    "file:///C:/Users/HP/Documents/portfolio/jkuat-reference.pdf": JKUAT_PAGE,
    "https://vic-k.vercel.app/jkuat-reference.pdf": JKUAT_PAGE,
    "file:///C:/Users/HP/Documents/portfolio/mayerfield-reference.pdf": MAYERFIELD_PAGE,
    "https://vic-k.vercel.app/mayerfield-reference.pdf": MAYERFIELD_PAGE,
}

writer = PdfWriter()

for source in (CV_SOURCE, JKUAT_SOURCE, MAYERFIELD_SOURCE):
    reader = PdfReader(source)
    for page in reader.pages:
        writer.add_page(page)

writer.add_outline_item("CV", 0)
writer.add_outline_item("JKUAT reference", JKUAT_PAGE)
writer.add_outline_item("Mayerfield reference", MAYERFIELD_PAGE)

annots = []
for page in writer.pages[:CV_PAGES]:
    annots.extend(page.get("/Annots") or [])

if annots:
    for annot in annots:
        obj = annot.get_object()
        action = obj.get("/A")
        uri = action.get("/URI") if action else None
        target_page_index = LINK_TARGETS.get(uri)
        if target_page_index is None:
            continue

        target_page = writer.pages[target_page_index]
        obj[NameObject("/A")] = DictionaryObject(
            {
                NameObject("/S"): NameObject("/GoTo"),
                NameObject("/D"): ArrayObject(
                    [target_page.indirect_reference, NameObject("/Fit")]
                ),
            }
        )

with open(OUTPUT, "wb") as f:
    writer.write(f)

print(OUTPUT)
