import Chip from '@/shared/ui/Chip';
import ChipRow from '@/shared/ui/ChipRow';

export default function TagFilterChips({tagNames, selectedTag, onSelectTag}) {
    return (
        <ChipRow>
            <Chip label="All" isSelected={selectedTag === null} onPress={() => onSelectTag(null)} />
            {tagNames.map((tagName) => (
                <Chip
                    key={tagName}
                    label={tagName}
                    isSelected={selectedTag === tagName}
                    onPress={() => onSelectTag(tagName)}
                />
            ))}
        </ChipRow>
    );
}
