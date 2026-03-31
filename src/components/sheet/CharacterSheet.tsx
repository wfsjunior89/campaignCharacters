import type { Character } from '@/lib/types/character';
import { ClassHeader } from './ClassHeader';
import { AbilityScores } from './AbilityScores';
import { CombatStats } from './CombatStats';
import { SavingThrows } from './SavingThrows';
import { SkillsList } from './SkillsList';
import { SpellsSection } from './SpellsSection';
import { FeaturesSection } from './FeaturesSection';
import { EquipmentSection } from './EquipmentSection';
import { ProficienciesSection } from './ProficienciesSection';
import { BiographySection } from './BiographySection';
import { StatusSection } from './StatusSection';
import { DefensesSection } from './DefensesSection';
import { SensesSection } from './SensesSection';

interface Props { character: Character }

export function CharacterSheet({ character }: Props) {
  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <ClassHeader character={character} />

      {/* Main two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-4 mb-4">
        {/* Left column: abilities, saves, skills */}
        <div className="space-y-4">
          <AbilityScores abilityScores={character.abilityScores} proficiencyBonus={character.proficiencyBonus} />
          <SavingThrows abilityScores={character.abilityScores} proficiencyBonus={character.proficiencyBonus} />
        </div>

        {/* Right column: combat, senses, status, defenses */}
        <div className="space-y-4">
          <CombatStats character={character} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <SensesSection senses={character.senses} />
            <StatusSection
              deathSaves={character.deathSaves}
              inspiration={character.inspiration}
              exhaustion={character.exhaustion}
              conditions={character.conditions}
              attunementSlots={character.attunementSlots}
            />
          </div>
          <DefensesSection
            damageResistances={character.damageResistances}
            damageImmunities={character.damageImmunities}
            damageVulnerabilities={character.damageVulnerabilities}
            conditionImmunities={character.conditionImmunities}
          />
          <ProficienciesSection proficiencies={character.proficiencies} />
        </div>
      </div>

      {/* Full-width skills */}
      <div className="mb-4">
        <SkillsList skills={character.skills} abilityScores={character.abilityScores} />
      </div>

      {/* Features */}
      {character.features.length > 0 && (
        <div className="mb-4">
          <FeaturesSection features={character.features} />
        </div>
      )}

      {/* Spells */}
      {(character.spellcasting.spells.length > 0 || character.spellcasting.spellcastingAbility) && (
        <div className="mb-4">
          <SpellsSection spellcasting={character.spellcasting} />
        </div>
      )}

      {/* Equipment & Biography */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <EquipmentSection equipment={character.equipment} currency={character.currency} />
        <BiographySection biography={character.biography} />
      </div>
    </div>
  );
}
