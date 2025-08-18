import { Button } from "@repo/ui/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@repo/ui/components/ui/card";

export default function Home() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="container mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8">Factory App</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Welcome to Factory</CardTitle>
              <CardDescription>
                This app uses shared UI components from the @repo/ui package
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mb-4">
                This is an example of how to use shadcn/ui components across multiple apps in your monorepo.
              </p>
              <div className="flex gap-2">
                <Button>Primary Action</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Shared Components</CardTitle>
              <CardDescription>
                All apps can use the same UI components
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mb-4">
                The Button and Card components are imported from the shared UI package.
              </p>
              <Button variant="destructive">Destructive Action</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Monorepo Structure</CardTitle>
              <CardDescription>
                Factory, Launchpad, Swap, and Referrals
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mb-4">
                All four apps share the same UI components and styling.
              </p>
              <Button variant="ghost">Ghost Button</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
