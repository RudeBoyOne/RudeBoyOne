import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Icon } from "@/components/Icon"

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="max-w-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Icon name="stars" className="text-yellow-500" />
            Bem-vindo
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p className="text-sm text-muted-foreground">
            Exemplo combinando Tailwind, shadcn/ui e Bootstrap Icons.
          </p>
          <Button className="gap-2">
            <Icon name="check-circle" />
            Confirmar
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

export default App
