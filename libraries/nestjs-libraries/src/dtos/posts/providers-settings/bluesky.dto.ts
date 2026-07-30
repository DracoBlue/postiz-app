import { IsOptional, IsString, MaxLength } from 'class-validator';
import { JSONSchema } from 'class-validator-jsonschema';

export class BlueskyDto {
  @IsString()
  @IsOptional()
  @MaxLength(20)
  @JSONSchema({
    description:
      'Optional BCP-47 language code for the post (e.g. "en", "de", "pt-BR"). ' +
      'Sets the AT Protocol `langs` field so language-based feeds and filters ' +
      'surface the post to the right audience. Leave empty to omit.',
  })
  language?: string;
}
