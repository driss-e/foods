
import React, { useState, useEffect, useMemo } from 'react';
import type { Theme, RecipeSuggestion } from './types';
import { useRecipes } from './hooks/useRecipes';
import { useFavorites } from './hooks/useFavorites';
import RecipeList from './components/RecipeList';
import RecipeDetail from './components/RecipeDetail';
import ThemeSwitcher from './components/ThemeSwitcher';
import AddRecipeModal from './components/AddRecipeModal';
import GeminiRecipeGenerator from './components/GeminiRecipeGenerator';
import { SparklesIcon } from './constants';

const App: React.FC = () => {
  const { 
    recipes, 
    selectedRecipe, 
    setSelectedRecipeId, 
    addRecipe, 
    addComment, 
    addRating 
  } = useRecipes();
  const { favoriteIds, isFavorite, toggleFavorite } = useFavorites();

  const [theme, setTheme] = useState<Theme>('dark');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isGeminiModalOpen, setIsGeminiModalOpen] = useState(false);
  const [generatedRecipe, setGeneratedRecipe] = useState<RecipeSuggestion | null>(null);
  const [showFavorites, setShowFavorites] = useState(false);

  useEffect(() => {
    document.documentElement.className = theme;
  }, [theme]);
  
  const handleRecipeGenerated = (suggestion: RecipeSuggestion) => {
    setGeneratedRecipe(suggestion);
    setIsGeminiModalOpen(false);
    setIsAddModalOpen(true);
  };
  
  const handleAddModalClose = () => {
    setIsAddModalOpen(false);
    setGeneratedRecipe(null);
  }

  const filteredRecipes = useMemo(() => {
    if (showFavorites) {
      return recipes.filter(r => favoriteIds.has(r.id));
    }
    return recipes;
  }, [recipes, showFavorites, favoriteIds]);

  return (
    <div className="bg-[rgb(var(--color-bg-primary))] text-[rgb(var(--color-text-primary))] font-sans flex flex-col h-screen">
      <header className="flex items-center justify-between p-4 border-b border-[rgb(var(--color-border))] shadow-sm sticky top-0 bg-[rgb(var(--color-bg-primary))] z-10">
        <h1 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">موسوعة الطبخ</h1>
        <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
                <button
                    onClick={() => setShowFavorites(false)}
                    className={`px-3 py-1 text-sm font-semibold rounded-full ${!showFavorites ? 'bg-[rgb(var(--color-accent))] text-white' : 'bg-transparent text-[rgb(var(--color-text-secondary))]'}`}
                >
                    الكل
                </button>
                <button
                    onClick={() => setShowFavorites(true)}
                    className={`px-3 py-1 text-sm font-semibold rounded-full ${showFavorites ? 'bg-[rgb(var(--color-accent))] text-white' : 'bg-transparent text-[rgb(var(--color-text-secondary))]'}`}
                >
                    المفضلة
                </button>
            </div>
            <div className="h-6 w-px bg-[rgb(var(--color-border))]"></div>
          <button onClick={() => setIsAddModalOpen(true)} className="px-4 py-2 bg-transparent text-[rgb(var(--color-text-primary))] border border-[rgb(var(--color-border))] rounded-md hover:bg-[rgb(var(--color-bg-tertiary))] text-sm">إضافة وصفة</button>
          <button onClick={() => setIsGeminiModalOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-[rgb(var(--color-ai-accent))] text-white font-semibold rounded-md hover:bg-[rgb(var(--color-ai-accent-hover))] text-sm">
            <SparklesIcon className="w-5 h-5"/>
            <span>اقتراح وصفة بالذكاء الاصطناعي</span>
          </button>
          <ThemeSwitcher theme={theme} setTheme={setTheme} />
        </div>
      </header>

      <main className="flex flex-1 overflow-hidden">
        <aside className="w-1/3 lg:w-1/4 xl:w-1/5 border-r border-[rgb(var(--color-border))] overflow-y-auto">
          <RecipeList
            recipes={filteredRecipes}
            selectedRecipeId={selectedRecipe?.id ?? null}
            onSelectRecipe={setSelectedRecipeId}
            favoriteIds={favoriteIds}
            onToggleFavorite={toggleFavorite}
          />
        </aside>

        <section className="flex-1 overflow-y-auto">
            <RecipeDetail
                recipe={selectedRecipe}
                onAddComment={addComment}
                onAddRating={addRating}
                isFavorite={selectedRecipe ? isFavorite(selectedRecipe.id) : false}
                onToggleFavorite={selectedRecipe ? toggleFavorite : () => {}}
            />
        </section>
      </main>

      <AddRecipeModal 
        isOpen={isAddModalOpen}
        onClose={handleAddModalClose}
        onAddRecipe={addRecipe}
        initialData={generatedRecipe}
      />

      <GeminiRecipeGenerator
        isOpen={isGeminiModalOpen}
        onClose={() => setIsGeminiModalOpen(false)}
        onRecipeGenerated={handleRecipeGenerated}
      />
    </div>
  );
};

export default App;
