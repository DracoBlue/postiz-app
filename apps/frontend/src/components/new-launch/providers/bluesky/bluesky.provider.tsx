'use client';

import { FC } from 'react';
import {
  PostComment,
  withProvider,
} from '@gitroom/frontend/components/new-launch/providers/high.order.provider';
import { ThreadFinisher } from '@gitroom/frontend/components/new-launch/finisher/thread.finisher';
import { Input } from '@gitroom/react/form/input';
import { BlueskyDto } from '@gitroom/nestjs-libraries/dtos/posts/providers-settings/bluesky.dto';
import { useSettings } from '@gitroom/frontend/components/launches/helpers/use.values';

const SettingsComponent: FC = () => {
  const form = useSettings();
  return (
    <>
      <Input
        label="Language"
        placeholder="BCP-47 code, e.g. en, de, pt-BR (optional)"
        {...form.register('language')}
      />
      <ThreadFinisher />
    </>
  );
};

export default withProvider({
  postComment: PostComment.POST,
  minimumCharacters: [],
  SettingsComponent: SettingsComponent,
  CustomPreviewComponent: undefined,
  dto: BlueskyDto,
  maximumCharacters: 300,
});
