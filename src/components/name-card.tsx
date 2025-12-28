import type { BabyName } from "@/lib/baby-names";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type NameCardProps = {
  nameData: BabyName;
};

export default function NameCard({ nameData }: NameCardProps) {
  return (
    <div className="animate-fade-in">
      <Card className="w-full max-w-md mx-auto shadow-lg border-2">
        <CardHeader className="text-center">
          <CardTitle className="text-5xl font-headline font-bold tracking-wide">
            {nameData.name}
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <p className="text-lg text-muted-foreground italic">
            &quot;{nameData.meaning}&quot;
          </p>
          <div className="flex justify-center gap-2 pt-2">
            <Badge variant="secondary">{nameData.gender}</Badge>
            <Badge variant="secondary">{nameData.origin}</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
