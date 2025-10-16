import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"

export default function VideoPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="outline" className="rounded-full bg-transparent">
          ← Back to Catalog
        </Button>
        <div />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6">
        <aside className="space-y-3">
          {[1, 2, 3].map((s) => (
            <Accordion key={s} type="single" collapsible className="rounded-xl border bg-card">
              <AccordionItem value={`s-${s}`} className="px-3">
                <AccordionTrigger className="text-sm font-semibold">Section Name</AccordionTrigger>
                <AccordionContent className="space-y-2">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="flex items-center justify-between rounded-md bg-muted px-3 py-2">
                      <span className="text-sm">Section Video {i + 1}</span>
                      <span className="size-2 rounded-full bg-success" />
                    </div>
                  ))}
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          ))}
        </aside>

        <section className="space-y-3">
          <h2 className="font-semibold">Video Title</h2>
          <div className="aspect-video rounded-xl bg-muted grid place-items-center">
            <div className="size-14 rounded-full bg-danger grid place-items-center text-primary-foreground font-semibold">
              ▶
            </div>
          </div>
          <div>
            <div className="font-semibold">Description</div>
            <p className="text-sm text-muted-foreground mt-1">
              Lorem ipsum is simply dummy text of the printing and typesetting industry...
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}
