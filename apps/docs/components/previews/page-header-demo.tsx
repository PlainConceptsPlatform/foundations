import { Button } from "@plainconceptsplatform/ui-components/button";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderContent,
  PageHeaderDescription,
  PageHeaderTitle,
} from "@plainconceptsplatform/ui-components/page-header";

export function PageHeaderDemo() {
  return (
    <div data-surface="expressive" className="rounded-lg p-6">
      <PageHeader>
        <PageHeaderContent>
          <PageHeaderTitle>Mentorships</PageHeaderTitle>
          <PageHeaderDescription>
            Small groups led by a mentor. Take a free place, or propose a group of your own.
          </PageHeaderDescription>
        </PageHeaderContent>
        <PageHeaderActions>
          <Button>Propose a group</Button>
        </PageHeaderActions>
      </PageHeader>
    </div>
  );
}
